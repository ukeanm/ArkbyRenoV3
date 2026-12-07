#!/usr/bin/env bash
set -euo pipefail

: "${SG_HOST:?Set SG_HOST in GitHub Actions secrets}"
: "${SG_USER:?Set SG_USER in GitHub Actions secrets}"
: "${SG_TARGET_PATH:?Set SG_TARGET_PATH in GitHub Actions secrets}"
: "${SG_SSH_KEY:?Set SG_SSH_KEY in GitHub Actions secrets}"
: "${SG_KNOWN_HOSTS:?Set SG_KNOWN_HOSTS in GitHub Actions secrets}"

[[ "$SG_HOST" =~ ^[A-Za-z0-9][A-Za-z0-9.-]*$ ]] || { echo 'Invalid SSH hostname'; exit 1; }
[[ "$SG_USER" =~ ^[A-Za-z0-9][A-Za-z0-9._-]*$ ]] || { echo 'Invalid SSH username'; exit 1; }
[[ "$SG_TARGET_PATH" =~ ^/[A-Za-z0-9_./-]+$ && "$SG_TARGET_PATH" != / ]] || { echo 'Use an absolute website folder path'; exit 1; }
[[ ! "$SG_TARGET_PATH" =~ (^|/)\.\.(/|$) ]] || { echo 'Parent directory traversal is not allowed'; exit 1; }
[[ "${SG_DRY_RUN:-true}" == true || "${SG_DRY_RUN:-true}" == false ]] || { echo 'Invalid dry-run value'; exit 1; }
upload_dir="${1:?Pass the prepared website directory}"
[[ -f "$upload_dir/index.html" && -f "$upload_dir/product-aurel.html" ]] || { echo 'Prepared website files are missing'; exit 1; }

ssh_dir=$(mktemp -d)
cleanup() {
  if [[ -n "${SSH_AGENT_PID:-}" ]]; then ssh-agent -k >/dev/null 2>&1 || true; fi
  rm -rf -- "$ssh_dir"
}
trap cleanup EXIT
chmod 700 "$ssh_dir"
printf '%s\n' "$SG_SSH_KEY" > "$ssh_dir/key"
printf '%s\n' "$SG_KNOWN_HOSTS" > "$ssh_dir/known_hosts"
chmod 600 "$ssh_dir/key" "$ssh_dir/known_hosts"
cat > "$ssh_dir/askpass" <<'ASKPASS'
#!/usr/bin/env bash
printf '%s\n' "${SG_SSH_PASSPHRASE:-}"
ASKPASS
chmod 700 "$ssh_dir/askpass"
eval "$(ssh-agent -s)" >/dev/null
export SSH_ASKPASS="$ssh_dir/askpass" SSH_ASKPASS_REQUIRE=force DISPLAY=siteground:0
ssh-add "$ssh_dir/key" </dev/null >/dev/null 2>&1

ssh_options=(-p 18765 -o BatchMode=yes -o StrictHostKeyChecking=yes
  -o "UserKnownHostsFile=$ssh_dir/known_hosts" -o ConnectTimeout=20)
# The destination must already exist; never guess or create a public website root.
ssh "${ssh_options[@]}" "$SG_USER@$SG_HOST" \
  "test -d '$SG_TARGET_PATH' && test -w '$SG_TARGET_PATH' && command -v rsync >/dev/null"

rsync_options=(-az --checksum --delay-updates --itemize-changes --chmod=D755,F644)
if [[ "${SG_DRY_RUN:-true}" == true ]]; then
  rsync_options+=(--dry-run)
  echo 'Dry run: no website files will be uploaded.'
fi
# No --delete: preserve files managed separately on the hosting account.
export RSYNC_RSH="ssh -p 18765 -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=$ssh_dir/known_hosts -o ConnectTimeout=20"
rsync "${rsync_options[@]}" -- "$upload_dir/" "$SG_USER@$SG_HOST:${SG_TARGET_PATH%/}/"
echo 'SiteGround sync completed.'
