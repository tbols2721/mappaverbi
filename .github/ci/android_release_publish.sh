#!/usr/bin/env bash
# Runs only in the separately permissioned publication job, not signing.
set -euo pipefail
[[ "$GITHUB_REF" == refs/heads/main && "$REPO" == tbols2721/mappaverbi ]]
export WAIT_SECONDS=0
bash .github/ci/verify-checked-main.sh
policy=.github/ci/android_release_policy.py
cert=release/signing-cert.sha256
tools="$ANDROID_HOME/build-tools/36.0.0"
meta="$RUNNER_TEMP/release-build.json"
printf '%s\n' "$META_JSON" | jq -S . > "$meta"
code=$(jq -r .versionCode "$meta")
version=$(jq -r .versionName "$meta")
tag=$(jq -r .tag "$meta")
[[ "$tag" == "android-v$version" && "$(jq -r .source "$meta")" == "$COMMIT" ]]
[[ "$(python3 "$policy" version "$(git rev-list --first-parent --count HEAD)" "$COMMIT" | jq -S -c .)" == "$(jq -S -c . "$meta")" ]]
releases="$RUNNER_TEMP/releases.json"
refresh_releases(){ gh api --paginate "repos/$REPO/releases?per_page=100" | jq -s '.' > "$releases"; }
refresh_releases
plan=$(python3 "$policy" plan "$meta" "$releases")
action=$(jq -r .action <<< "$plan")
previous=$(jq -r .previous <<< "$plan")

# Existing tag must resolve to the expected source; never replace any tag.
tag_exists=false
set +e
git ls-remote --exit-code --tags origin "refs/tags/$tag" >/dev/null
rc=$?
set -e
case "$rc" in
  0) tag_exists=true; [[ "$(gh api "repos/$REPO/commits/$tag" --jq .sha)" == "$COMMIT" ]];;
  2) ;;
  *) echo 'Tag lookup failed'; exit 1;;
esac
verify_prior(){
  local selected=$1 dir=$2 selected_sha previous_meta
  selected_sha=$(gh api "repos/$REPO/commits/$selected" --jq .sha)
  [[ "$selected_sha" =~ ^[a-f0-9]{40}$ ]]
  git rev-list --first-parent origin/main | grep -Fx "$selected_sha" >/dev/null
  previous_meta="$dir-meta.json"
  python3 "$policy" version "$(git rev-list --first-parent --count "$selected_sha")" "$selected_sha" > "$previous_meta"
  [[ "$(jq -r .tag "$previous_meta")" == "$selected" ]]
  mkdir -p "$dir"
  gh release download "$selected" --repo "$REPO" -D "$dir" -p MappaVerbi.apk -p MappaVerbi.apk.sha256 -p release-metadata.json
  python3 "$policy" verify-distribution "$tools" "$dir" "$previous_meta" "$cert" --checked-history
}
if [[ -n "$previous" ]]; then
  verify_prior "$previous" "$RUNNER_TEMP/previous"
  previous_sha=$(gh api "repos/$REPO/commits/$previous" --jq .sha)
  git merge-base --is-ancestor "$previous_sha" "$COMMIT"
fi

# Download any exact existing assets without overwriting. A valid complete
# published release is immutable and verified on retry, not recreated.
existing="$RUNNER_TEMP/existing"
distribution="$RUNNER_TEMP/distribution"
mkdir -p "$existing" "$distribution"
existing_release=$(jq -c --arg tag "$tag" '[.[][] | select(.tag_name==$tag)][0] // empty' "$releases")
if [[ -n "$existing_release" ]]; then
  while IFS= read -r asset; do
    [[ "$asset" == MappaVerbi.apk || "$asset" == MappaVerbi.apk.sha256 || "$asset" == release-metadata.json ]]
    gh release download "$tag" --repo "$REPO" -D "$existing" -p "$asset"
  done < <(jq -r '.assets[].name' <<< "$existing_release")
fi
if [[ "$action" == existing ]]; then
  [[ "$tag_exists" == true ]]
  python3 "$policy" verify-distribution "$tools" "$existing" "$meta" "$cert"
  python3 "$policy" release-notes "$existing/MappaVerbi.apk" "$meta" > "$RUNNER_TEMP/release-notes.md"
  [[ "$(gh release view "$tag" --repo "$REPO" --json body --jq .body)" == "$(cat "$RUNNER_TEMP/release-notes.md")" ]]
  echo 'Exact immutable release already published and verified.'
else
  if [[ "$action" == resume ]]; then
    # Reuse a previous interrupted draft's verified APK, never replace it.
    python3 "$policy" verify-apk "$tools" "$existing/MappaVerbi.apk" "$meta" --cert "$cert"
    cp "$existing/MappaVerbi.apk" "$distribution/"
    python3 "$policy" manifest "$distribution" "$meta" "$cert"
  else
    # Signed output of this exact run, from the environment-only signer job.
    python3 "$policy" verify-distribution "$tools" "$RUNNER_TEMP/signed" "$meta" "$cert"
    cp "$RUNNER_TEMP/signed/"{MappaVerbi.apk,MappaVerbi.apk.sha256,release-metadata.json} "$distribution/"
  fi
  python3 "$policy" verify-distribution "$tools" "$distribution" "$meta" "$cert"
  notes="$RUNNER_TEMP/release-notes.md"
  python3 "$policy" release-notes "$distribution/MappaVerbi.apk" "$meta" > "$notes"
  if [[ -z "$existing_release" ]]; then
    extra=()
    if [[ "$tag_exists" == true ]]; then extra+=(--verify-tag); fi
    gh release create "$tag" --repo "$REPO" --target "$COMMIT" --draft --latest=false "${extra[@]}" \
      --title "MappaVerbi Android $version" \
      --notes-file "$notes"
  fi
  [[ "$(gh release view "$tag" --repo "$REPO" --json body --jq .body)" == "$(cat "$notes")" ]]
  for asset in MappaVerbi.apk MappaVerbi.apk.sha256 release-metadata.json; do
    if [[ -f "$existing/$asset" ]]; then
      cmp "$existing/$asset" "$distribution/$asset" || { echo "Existing draft asset differs: $asset; no overwrite"; exit 1; }
    else
      gh release upload "$tag" --repo "$REPO" "$distribution/$asset"
    fi
  done
  [[ "$(gh release view "$tag" --repo "$REPO" --json isDraft,assets,targetCommitish --jq '.isDraft and (.assets | map(.name) | sort == ["MappaVerbi.apk","MappaVerbi.apk.sha256","release-metadata.json"])')" == true ]]
  [[ "$(gh release view "$tag" --repo "$REPO" --json targetCommitish --jq .targetCommitish)" == "$COMMIT" ]]
  mkdir -p "$RUNNER_TEMP/uploaded"
  gh release download "$tag" --repo "$REPO" -D "$RUNNER_TEMP/uploaded" -p MappaVerbi.apk -p MappaVerbi.apk.sha256 -p release-metadata.json
  for asset in MappaVerbi.apk MappaVerbi.apk.sha256 release-metadata.json; do cmp "$distribution/$asset" "$RUNNER_TEMP/uploaded/$asset"; done
  python3 "$policy" verify-distribution "$tools" "$RUNNER_TEMP/uploaded" "$meta" "$cert"
  bash .github/ci/verify-checked-main.sh
  # Publish only complete verified draft; never set an older build latest.
  gh release edit "$tag" --repo "$REPO" --draft=false --latest=false
  [[ "$(gh api "repos/$REPO/commits/$tag" --jq .sha)" == "$COMMIT" ]]
  [[ "$(gh release view "$tag" --repo "$REPO" --json isDraft --jq .isDraft)" == false ]]
  [[ "$(gh release view "$tag" --repo "$REPO" --json body --jq .body)" == "$(cat "$notes")" ]]
fi

# Runs are serialized with queue:max. Select highest checked main version,
# not completion order, and independently validate any other chosen release.
refresh_releases
latest=$(python3 "$policy" latest "$releases")
if [[ "$latest" != "$tag" ]]; then verify_prior "$latest" "$RUNNER_TEMP/highest"; fi
gh release edit "$latest" --repo "$REPO" --latest
[[ "$(gh api "repos/$REPO/releases/latest" --jq .tag_name)" == "$latest" ]]
echo "Stable latest Android release: $latest"
gh release view "$tag" --repo "$REPO" --json url,isDraft,assets,targetCommitish
