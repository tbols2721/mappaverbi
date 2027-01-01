#!/usr/bin/env bash
set -euo pipefail
[[ "$GITHUB_REF" == refs/heads/main && "$REPO" == tbols2721/mappaverbi && "$COMMIT" =~ ^[a-f0-9]{40}$ ]]
[[ "$(git rev-parse HEAD)" == "$COMMIT" ]]
[[ "$(gh api "repos/$REPO" --jq .id)" == 1513168547 ]]
git fetch --no-tags origin refs/heads/main:refs/remotes/origin/main
git rev-list --first-parent origin/main | grep -Fx "$COMMIT" >/dev/null || { echo 'Source is not a protected main first-parent commit'; exit 1; }

# Both real push workflows must have passed this exact SHA. Do not interpret a
# skipped, cancelled, PR, fork, manual, or different-commit check as success.
deadline=$((SECONDS+ ${WAIT_SECONDS:-3600}))
for workflow in check mobile; do
  while :; do
    runs=$(gh api --method GET "repos/$REPO/actions/workflows/$workflow.yml/runs" \
      -f branch=main -f event=push -f head_sha="$COMMIT" -F per_page=1)
    entry=$(jq -c '.workflow_runs[0] // empty' <<< "$runs")
    if [[ -n "$entry" ]]; then
      jq -e --arg sha "$COMMIT" '.head_sha==$sha and .head_branch=="main" and .event=="push" and .head_repository.id==1513168547' <<< "$entry" >/dev/null
      status=$(jq -r .status <<< "$entry")
      if [[ "$status" == completed ]]; then
        [[ "$(jq -r .conclusion <<< "$entry")" == success ]] || { echo "$workflow exact push run did not pass"; exit 1; }
        id=$(jq -r .id <<< "$entry")
        [[ "$id" =~ ^[0-9]+$ ]]
        jobs=$(mktemp "$RUNNER_TEMP/mappa-check-jobs.XXXXXX")
        gh api "repos/$REPO/actions/runs/$id/jobs?filter=latest&per_page=100" > "$jobs"
        python3 .github/ci/android_release_policy.py verify-jobs "$workflow" "$jobs"
        rm -f "$jobs"
        echo "$workflow exact checked main run $id passed"
        break
      fi
    fi
    (( SECONDS < deadline )) || { echo "$workflow exact push checks not complete within wait bound"; exit 1; }
    sleep 15
  done
done
