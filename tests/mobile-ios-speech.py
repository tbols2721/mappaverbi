"""Run the actual app-local speech bridge on a fresh disposable hosted iOS simulator."""
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import time

APP = "io.github.tbols2721.mappaverbi"
FLAG = "--mappa-ci-speech-smoke"
UDID = re.compile(r"^[0-9A-Fa-f-]{36}$")


def sim(*args, limit=30):
    return subprocess.run(
        ["xcrun", "simctl", *args], check=True, text=True,
        stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=limit,
    ).stdout.strip()


def select_profile():
    devices = json.loads(sim("list", "devices", "available", "-j"))["devices"]
    candidates = []
    for runtime, items in devices.items():
        if not re.fullmatch(r"com\.apple\.CoreSimulator\.SimRuntime\.iOS-\d+(?:-\d+)*", runtime):
            continue
        version = tuple(map(int, runtime.rsplit("iOS-", 1)[1].split("-")))
        for device in items:
            kind = device.get("deviceTypeIdentifier", "")
            if device.get("isAvailable") is True and re.fullmatch(
                r"com\.apple\.CoreSimulator\.SimDeviceType\.iPhone-[A-Za-z0-9-]+", kind
            ):
                candidates.append((version, runtime, kind))
    if not candidates:
        raise RuntimeError("No compatible installed iPhone simulator runtime")
    _, runtime, kind = max(candidates)
    return kind, runtime


def wait_for(path, wanted, seconds):
    deadline = time.monotonic() + seconds
    while time.monotonic() < deadline:
        if path.is_file():
            raw = path.read_bytes()
            if len(raw) > 64:
                raise RuntimeError("Invalid smoke state size")
            state = raw.decode("ascii").strip()
            if state in wanted:
                return state
            if state not in {"background-requested"}:
                raise RuntimeError("Unexpected native smoke state: " + state)
        time.sleep(.5)
    raise TimeoutError("Native speech smoke timed out")


def main():
    if os.environ.get("GITHUB_ACTIONS") != "true" or os.environ.get("RUNNER_OS") != "macOS":
        raise RuntimeError("Run only on disposable hosted macOS CI")
    app = Path(sys.argv[1]).resolve(strict=True)
    if app.name != "App.app" or not app.is_dir():
        raise RuntimeError("Expected App.app simulator artifact")
    profile, runtime = select_profile()
    udid = sim("create", "Mappa CI Speech Smoke", profile, runtime)
    if not UDID.fullmatch(udid):
        raise RuntimeError("Invalid simulator UDID; refusing further operations")
    try:
        sim("boot", udid)
        sim("bootstatus", udid, "-b", limit=240)
        sim("install", udid, str(app), limit=120)
        data = Path(sim("get_app_container", udid, APP, "data")).resolve(strict=True)
        state_path = data / "tmp" / "speech-ci-state.txt"
        if state_path.exists():
            raise RuntimeError("Fresh simulator unexpectedly has prior smoke state")
        sim("launch", udid, APP, FLAG, limit=45)
        first = wait_for(state_path, {"pass-no-voice", "background-requested"}, 80)
        if first == "pass-no-voice":
            print("Actual native bridge registered and no installed English voice; unavailable/rejection verified. Audible and lifecycle playback remain untested.")
            return
        # Launch the simulator's built-in Settings to actually background our
        # app; do not synthesize lifecycle notifications or terminate our app.
        sim("launch", udid, "com.apple.Preferences", limit=30)
        time.sleep(1.5)
        sim("launch", udid, APP, FLAG, limit=30)
        result = wait_for(state_path, {"pass-voice-lifecycle"}, 60)
        print("Actual simulator native speech accepted; exact terminal end, explicit stop and real background cancellation, resumed playback verified:", result)
    finally:
        # Only this invocation's disposable simulator, never the host's default device.
        try:
            sim("shutdown", udid, limit=30)
        except subprocess.CalledProcessError:
            pass
        sim("delete", udid, limit=30)


if __name__ == "__main__":
    main()
