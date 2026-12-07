"""Run over SSH after publication to clear SiteGround's server and CDN caches."""
import json
import re
import subprocess
import sys


def purge(domain):
    if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9.-]*\.[A-Za-z]{2,}', domain):
        raise ValueError('Invalid public website domain')
    result = subprocess.run([
        'site-tools-client', '-j', 'domain-all', 'update',
        'id=' + domain, 'flush_cache=1', 'path=/(.*)',
    ], check=True, capture_output=True, text=True, timeout=60)
    response = json.loads(result.stdout)
    if (not isinstance(response, dict) or 'err_code' in response
            or response.get('msg') != 'OK' or response.get('flush_cache') != 1
            or domain not in response.get('domains_cdn', [])):
        raise RuntimeError('SiteGround did not confirm the CDN purge for ' + domain)
    print('SiteGround server/CDN cache purge confirmed for ' + domain + '.')
    print('CDN propagation across all locations can take up to 180 seconds.')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Usage: purge-siteground-cache.py DOMAIN')
    try:
        purge(sys.argv[1])
    except (ValueError, RuntimeError, OSError, subprocess.SubprocessError) as error:
        print('Cache purge failed after publication: ' + str(error), file=sys.stderr)
        raise SystemExit(1)
