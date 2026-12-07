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

1. Include the latest website files in `main`. Review site-specific PHP form/mail settings and the Google Maps API key placeholders before publishing to the live domain.
2. Back up the current SiteGround website. Uploads replace same-path files, including `.htaccess` and PHP handlers.
3. Add the secrets above. Leave `SITEGROUND_DEPLOY_ENABLED` absent/off during the first test.
4. Run **Actions → Deploy website to SiteGround → Run workflow**, on `main`, with **dry_run checked**. Inspect the listed changes and resolve any connection errors.
5. Run again with **dry_run unchecked** to publish, then check the homepage, collection, Aurel page, French toggle, downloads, clean URLs, and forms on the domain.
6. After the first deployment is verified, under the Actions **Variables** tab create `SITEGROUND_DEPLOY_ENABLED` with value `true`. Future pushes to `main` publish automatically. View each result in Actions. Set this variable to `false` to stop automatic deployment; manual runs remain available on `main`.

For the first setup, the enable variable is intentionally absent/off until the actual hosting connection is configured. Adding these files alone does not publish the website.

## Behavior and recovery

Deployments run one at a time. The first upload includes the complete website media library and may take longer; subsequent runs use checksums to transfer changed files. No remote files are deleted. If a file is removed from GitHub it remains on the server until deliberately removed separately. Sync failures may leave a partially updated site; restore the SiteGround backup if needed. Reverting a Git commit and deploying it restores tracked file content but does not remove newly added remote files.

References: [SiteGround SSH](https://www.siteground.com/kb/how_to_log_in_to_my_shared_account_via_ssh_in_mac_os), [GitHub Actions secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).
