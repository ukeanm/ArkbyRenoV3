# SiteGround deployment for arkbyreno.com

The GitHub workflow publishes tracked website pages, PHP handlers, assets, and `.htaccess` from `main`. No Node.js build is required. Development scripts, Git files, local secrets, and README files are not uploaded.

## Connect SiteGround

In Site Tools for **arkbyreno.com**, open **Devs → SSH Keys Manager**. Create or import a dedicated deployment key. Obtain the SSH hostname and username from **SSH Credentials**. SSH uses port **18765**. Confirm the full absolute document-root path for this site; do not guess it. The folder must already exist and be writable, and the server must have `rsync` available.

Under GitHub repository **Settings → Secrets and variables → Actions → Secrets**, add:

| Name | Value |
| --- | --- |
| `SG_HOST` | SSH hostname from SiteGround |
| `SG_USER` | SSH username from SiteGround |
| `SG_TARGET_PATH` | Confirmed absolute document-root path |
| `SG_SSH_KEY` | Complete deployment private key |
| `SG_SSH_PASSPHRASE` | Key passphrase, if encrypted; otherwise omit |
| `SG_KNOWN_HOSTS` | Verified SSH host-key line for `[hostname]:18765` |

Obtain the host key with `ssh-keyscan -p 18765 YOUR_SSH_HOST`, then verify its fingerprint with SiteGround through a trusted channel before saving it. Never disable host-key checking. Keep private keys in GitHub Secrets, not in this repository.

## First deployment

1. Include the latest website files in `main`. PHP form/mail settings must match the intended live configuration. Google Maps placeholders are resolved on SiteGround using each existing live page’s key; that credential stays on the server.
2. Back up the current SiteGround website. Uploads replace same-path files, including `.htaccess` and PHP handlers.
3. Add the secrets above. Leave `SITEGROUND_DEPLOY_ENABLED` absent/off during the first test.
4. Run **Actions → Deploy website to SiteGround → Run workflow**, on `main`, with **dry_run checked**. Inspect the listed changes and resolve any connection errors.
5. Run again with **dry_run unchecked** to publish, then check the homepage, collection, Aurel page, French toggle, downloads, clean URLs, and forms on the domain.
6. After the first deployment is verified, under the Actions **Variables** tab create `SITEGROUND_DEPLOY_ENABLED` with value `true`. Future pushes to `main` publish automatically. View each result in Actions. Set this variable to `false` to stop automatic deployment; manual runs remain available on `main`.

For the first setup, the enable variable is intentionally absent/off until the actual hosting connection is configured. Adding these files alone does not publish the website.

## Behavior and recovery

Deployments run one at a time. Changes are staged outside `public_html`, with unchanged media linked from the current site. The first checkout includes the complete website media library and may take longer; uploads use checksums to transfer changed files. The server must have Python 3 and rsync. No remote files are deleted. If a file is removed from GitHub it remains on the server until deliberately removed separately. Before publication, host-only Maps settings are inserted into the staged pages without leaving SiteGround. Previous versions of replaced files are backed up outside the document root in a unique `.github-deploy-*/backup` directory printed in the run log. Sync failures may leave a partially updated site; use this backup or a SiteGround backup if needed. Reverting a Git commit and deploying it restores tracked file content but does not remove newly added remote files.

References: [SiteGround SSH](https://www.siteground.com/kb/how_to_log_in_to_my_shared_account_via_ssh_in_mac_os), [GitHub Actions secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).

## Confirmed hosting connection

Verified December 7, 2026: `/home/customer/www/arkbyreno.com/public_html` is the writable document root, and Python 3 and rsync are available. The dedicated SiteGround key is `github-actions-arkbyreno-20261207`; its private key and generated passphrase are in GitHub Actions secrets. Original SiteGround keys remain unchanged.

## Automatic cache clearing

After a successful live upload, the existing SSH credentials run `scripts/purge-siteground-cache.py` for `SG_DOMAIN` (`arkbyreno.com` in the workflow). It uses SiteGround's installed `site-tools-client` to flush all paths through `domain-all update id=arkbyreno.com flush_cache=1 'path=/(.*)'`. The server response must explicitly confirm the domain's CDN purge. No additional credentials or WordPress installation are needed.

Dry runs and failed publications never purge the cache. A purge command failure, timeout, malformed response, or missing CDN confirmation fails the workflow; the newly published website and its backup remain in place. Re-run the failed job to retry publication and purging. As a manual fallback, use **Site Tools → Speed → CDN → Purge cache**.

SiteGround says worldwide propagation may take up to 180 seconds. This clears hosting/CDN caches; a visitor's already-open page or browser-cached file may still need a refresh. The cache tool must remain installed, and this workflow expects SiteGround CDN to be active for the configured domain.

Verified December 7, 2026 using disposable HTML and static files: both returned the old version with `x-sg-cdn: 1` and `x-proxy-cache: HIT` after changing the origin file, then the new version with `MISS` immediately after the native purge. The test files were removed.

Reference: [SiteGround CDN configuration and purging](https://www.siteground.com/kb/siteground-cdn-configuration).
