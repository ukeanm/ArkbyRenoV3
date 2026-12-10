"""Run on SiteGround: preserve host-only settings, back up, then publish."""
from pathlib import Path
import re
import shutil
import subprocess
import sys


def publish(live, staged, backup):
    live, staged, backup = (p.resolve() for p in (live, staged, backup))
    if not (live / 'index.html').is_file() or not (staged / 'index.html').is_file():
        raise ValueError('Both the existing and prepared websites must have index.html')
    if live == staged or live in staged.parents or live in backup.parents:
        raise ValueError('Staging and backups must be outside the public website')
    if backup.exists():
        raise ValueError('Use a new backup directory for each deployment')
    replacements = []
    for page in staged.rglob('*.html'):
        content = page.read_text()
        if 'YOUR_GOOGLE_MAPS_API_KEY' not in content:
            continue
        current = live / page.relative_to(staged)
        if not current.is_file():
            raise ValueError(f'Existing Maps configuration missing for {page.name}')
        keys = set(re.findall(r'AIza[0-9A-Za-z_-]{35}', current.read_text()))
        if len(keys) != 1:
            raise ValueError(f'Expected exactly one existing Maps key in {page.name}')
        replacements.append((page, content.replace('YOUR_GOOGLE_MAPS_API_KEY', keys.pop())))
    # Resolve every placeholder before changing any live file. Replace staging
    # files atomically so a possible rsync hard link cannot modify the live site.
    for page, content in replacements:
        temporary = page.with_name(page.name + '.configured')
        temporary.write_text(content)
        temporary.replace(page)
    backup.mkdir(parents=True, mode=0o700)
    subprocess.run([
        'rsync', '-ac', '--delay-updates', '--itemize-changes', '--chmod=Du=rwx,Dgo=rx,Fu=rw,Fgo=r',
        '--backup', '--backup-dir=' + str(backup), str(staged) + '/', str(live) + '/'
    ], check=True)
    # Hosting keeps files omitted by rsync. Retire only explicitly withdrawn
    # pages, retaining a backup and allowing a later release to restore them.
    for name in ('product-flexa.html',):
        current = live / name
        if not (staged / name).exists() and current.is_file():
            saved = backup / name
            if not saved.exists():
                shutil.copy2(current, saved)
            current.unlink()
    shutil.rmtree(staged)
    print(f'Published website. Previous versions of replaced files: {backup}')
    print(f'Preserved Maps settings locally in {len(replacements)} page(s).')


if __name__ == '__main__':
    if len(sys.argv) != 4:
        raise SystemExit('Usage: publish-siteground.py LIVE STAGED BACKUP')
    publish(*(Path(p) for p in sys.argv[1:]))
