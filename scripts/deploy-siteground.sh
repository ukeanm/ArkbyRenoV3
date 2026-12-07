#!/usr/bin/env bash
set -euo pipefail

: "${SG_DOMAIN:?Set SG_DOMAIN to the public website domain}"
: "${SG_HOST:?Set SG_HOST in GitHub Actions secrets}"
: "${SG_USER:?Set SG_USER in GitHub Actions secrets}"
: "${SG_TARGET_PATH:?Set SG_TARGET_PATH in GitHub Actions secrets}"
: "${SG_SSH_KEY:?Set SG_SSH_KEY in GitHub Actions secrets}"
: "${SG_KNOWN_HOSTS:?Set SG_KNOWN_HOSTS in GitHub Actions secrets}"

[[ "$SG_DOMAIN" =~ ^[A-Za-z0-9][A-Za-z0-9.-]*\.[A-Za-z]{2,}$ ]] || { echo 'Invalid public website domain'; exit 1; }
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
  "test -d '$SG_TARGET_PATH' && test -w '$SG_TARGET_PATH' && command -v rsync >/dev/null && command -v python3 >/dev/null && command -v site-tools-client >/dev/null"

rsync_options=(-az --checksum --delay-updates --itemize-changes --chmod=Du=rwx,Dgo=rx,Fu=rw,Fgo=r)
export RSYNC_RSH="ssh -p 18765 -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=$ssh_dir/known_hosts -o ConnectTimeout=20"
if [[ "${SG_DRY_RUN:-true}" == true ]]; then
  echo 'Dry run: no website files will be uploaded.'
  rsync "${rsync_options[@]}" --dry-run -- "$upload_dir/" "$SG_USER@$SG_HOST:${SG_TARGET_PATH%/}/"
else
  # Prepare changes outside public_html; existing matching assets can be linked.
  parent_dir="${SG_TARGET_PATH%/}"
  parent_dir="${parent_dir%/*}"
  work_dir=$(ssh "${ssh_options[@]}" "$SG_USER@$SG_HOST" "mktemp -d '$parent_dir/.github-deploy-XXXXXXXX'")
  [[ "$work_dir" == "$parent_dir/".github-deploy-* && "$work_dir" =~ ^/[A-Za-z0-9_./-]+$ ]] || { echo 'Invalid server staging directory'; exit 1; }
  rsync "${rsync_options[@]}" --link-dest="${SG_TARGET_PATH%/}" -- "$upload_dir/" "$SG_USER@$SG_HOST:$work_dir/site/"
  # Preserve Maps keys on SiteGround itself; they never enter GitHub or its logs.
  script_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
  ssh "${ssh_options[@]}" "$SG_USER@$SG_HOST" \
    "python3 - '${SG_TARGET_PATH%/}' '$work_dir/site' '$work_dir/backup'" < "$script_dir/publish-siteground.py"
  echo '::group::Clear SiteGround server and CDN cache'
  ssh "${ssh_options[@]}" "$SG_USER@$SG_HOST" \
    "python3 - '$SG_DOMAIN'" < "$script_dir/purge-siteground-cache.py"
  echo '::endgroup::'
fi
echo 'SiteGround sync completed.'
