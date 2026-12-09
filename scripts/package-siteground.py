"""Copy tracked website files into a clean upload directory."""
from pathlib import Path
import hashlib
import html
import re
import shutil
import subprocess
import sys
from urllib.parse import parse_qsl, unquote, urlencode, urlsplit, urlunsplit


ASSET_LINK = re.compile(r'''(?<![\w:-])((?:src|href)\s*=\s*)(["'])(.*?)\2''', re.IGNORECASE)


def version_asset_links(markup, source, versions):
    """Refresh browser caches when local styles, scripts, or documents change."""
    def replace(match):
        url = urlsplit(html.unescape(match[3]))
        relative = Path(unquote(url.path).lstrip('/'))
        if (url.scheme or url.netloc or not relative.parts
                or relative.parts[0] != 'assets'
                or relative.suffix.lower() not in {'.css', '.js', '.pdf', '.zip'}):
            return match[0]
        path = (source / relative).resolve()
        if not path.is_relative_to(source / 'assets') or not path.is_file():
            return match[0]
        if path not in versions:
            digest = hashlib.sha256()
            with path.open('rb') as asset:
                for chunk in iter(lambda: asset.read(1024 * 1024), b''):
                    digest.update(chunk)
            versions[path] = digest.hexdigest()[:16]
        query = [(key, value) for key, value in parse_qsl(url.query, keep_blank_values=True) if key != 'v']
        query.append(('v', versions[path]))
        versioned = urlunsplit((url.scheme, url.netloc, url.path, urlencode(query), url.fragment))
        return match[1] + match[2] + html.escape(versioned, quote=True) + match[2]

    return ASSET_LINK.sub(replace, markup)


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
    versions = {}
    for relative in selected:
        target = destination / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        if len(relative.parts) == 1 and relative.suffix in {'.html', '.php'}:
            target.write_text(version_asset_links((source / relative).read_text(), source, versions))
        else:
            shutil.copyfile(source / relative, target)
    print(f'Prepared {len(selected)} website files for SiteGround.')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Usage: package-siteground.py OUTPUT_DIRECTORY')
    package(Path.cwd(), Path(sys.argv[1]))
