#!/usr/bin/env python3
"""Verify a same-signature synthetic release update on one ephemeral emulator."""
import argparse
import re
import subprocess
import time
import xml.etree.ElementTree as ET

APP_ID="io.github.tbols2721.mappaverbi"
DUMP="/sdcard/mappaverbi-synthetic-release-ui.xml"


def command(*args, timeout=30):
    return subprocess.run(["adb", *args], check=True, capture_output=True, text=True, timeout=timeout).stdout


def main():
    p=argparse.ArgumentParser()
    p.add_argument("previous")
    p.add_argument("current")
    p.add_argument("code", type=int)
    args=p.parse_args()
    devices=[line.split() for line in command("devices").splitlines()[1:] if line.strip()]
    assert len(devices)==1 and len(devices[0])>=2 and devices[0][1]=="device" and re.fullmatch(r"emulator-\d+", devices[0][0]), "Exactly one isolated emulator required; refuse physical devices"
    serial=devices[0][0]
    def adb(*a,timeout=30):return command("-s",serial,*a,timeout=timeout)
    def shell(*a,timeout=30):return adb("shell",*a,timeout=timeout)
    def pkg():return shell("dumpsys","package",APP_ID)
    def version(number):
        state=pkg()
        assert re.search(rf"\bversionCode={number}\b",state), "Unexpected installed version"
        assert re.search(rf"\bversionName=1\.0\.{number}\b",state), "Unexpected installed version name"
        first=re.search(r"firstInstallTime=([^\n]+)",state)
        assert first, "Missing first installation time"
        return first[1]
    def ui():
        shell("uiautomator","dump",DUMP,timeout=20)
        return ET.fromstring(shell("cat",DUMP,timeout=10))
    def find(label,timeout=45):
        deadline=time.monotonic()+timeout
        while time.monotonic()<deadline:
            try:
                nodes=[x for x in ui().iter("node") if x.get("text")==label or x.get("content-desc")==label]
                if nodes:return nodes[0]
            except (ET.ParseError,subprocess.CalledProcessError,subprocess.TimeoutExpired):
                pass
            time.sleep(1)
        raise AssertionError("Synthetic release UI not found: "+label)
    def tap(label):
        node=find(label)
        bounds=[int(x) for x in re.findall(r"\d+",node.get("bounds",""))]
        assert len(bounds)==4 and bounds[2]>bounds[0] and bounds[3]>bounds[1],"Invalid visible control bounds"
        shell("input","tap",str((bounds[0]+bounds[2])//2),str((bounds[1]+bounds[3])//2))
    def launch():
        out=shell("am","start","-W","-n",APP_ID+"/.MainActivity")
        assert "Error:" not in out and "Exception:" not in out
        find("Psalm 22:2")
    try:
        print("Installing lower-version, synthetic-signed release",flush=True)
        assert "Success" in adb("install",args.previous,timeout=60)
        install_time=version(args.code-1)
        shell("svc","wifi","disable");shell("svc","data","disable");shell("cmd","connectivity","airplane-mode","enable")
        assert shell("settings","get","global","airplane_mode_on").strip()=="1"
        launch()
        # Deliberately create one non-sensitive synthetic bookmark by actual
        # release UI. Do not attach CDP/debugging or read app file storage.
        tap("Save")
        find("Saved")
        tap("Journal")
        find("Saved (1)")
        shell("input","keyevent","4")
        find("Saved")
        # Relaunch normally before the upgrade and verify the bookmark exists.
        # The preceding UI interactions allow the normal WebView data write.
        shell("input","keyevent","3")
        launch()
        find("Saved")
        print("Installing higher-version release with same disposable signer",flush=True)
        assert "Success" in adb("install","-r",args.current,timeout=60)
        assert version(args.code)==install_time,"App was reinstalled instead of upgraded"
        launch()
        find("Saved")
        tap("Journal")
        find("Saved (1)")
        print("Synthetic signed release actually upgraded; bookmark, firstInstallTime, offline reader and increasing version retained.",flush=True)
    finally:
        shell("rm","-f",DUMP)

if __name__=="__main__":
    main()
