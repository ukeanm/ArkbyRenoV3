"""Copy tracked website files into a clean upload directory."""
from pathlib import Path
import shutil
import subprocess
import sys


def package(source, destination):
    source = source.resolve()
    destination = destination.resolve()
    if destination.exists():
        raise ValueError('Upload directory must not already exist')
    names = subprocess.check_output(
        ['git', 'ls-files', '-z'], cwd=source
    ).decode().split('\0')
    selected = []
    for name in filter(None, names):
        relative = Path(name)
        is_root_page = len(relative.parts) == 1 and (
            relative.suffix in {'.html', '.php'} or name == '.htaccess'
        )
        is_asset = relative.parts[0] in {'assets', 'forms'}
        if not (is_root_page or is_asset):
            continue
        if name != '.htaccess' and any(p.startswith('.') for p in relative.parts):
            continue
        if relative.name in {'README.md', 'AGENTS.md', 'error_log'}:
            continue
        if relative.suffix.lower() in {'.pem', '.key', '.log'}:
            continue
        path = source / relative
        if path.is_symlink() or not path.is_file():
            raise ValueError(f'Missing file or unsupported symlink: {name}')
        selected.append(relative)
    for required in ['index.html', 'product-aurel.html', '.htaccess']:
        if Path(required) not in selected:
            raise ValueError(f'Required website file is missing: {required}')
    destination.mkdir(parents=True)
    for relative in selected:
        target = destination / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source / relative, target)
    print(f'Prepared {len(selected)} website files for SiteGround.')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Usage: package-siteground.py OUTPUT_DIRECTORY')
    package(Path.cwd(), Path(sys.argv[1]))
