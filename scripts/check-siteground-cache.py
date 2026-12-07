"""Temporary end-to-end cache probe, using unique disposable public files."""
from pathlib import Path
import json, subprocess, sys, time, urllib.request, uuid
root=Path(sys.argv[1]); name='cache-check-'+uuid.uuid4().hex
paths=[root/'assets'/(name+ext) for ext in ['.html','.txt']]
urls=['https://arkbyreno.com/assets/'+p.name for p in paths]
def get(url):
    r=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'}),timeout=20)
    return r.read().decode(),r.headers.get('x-proxy-cache'),r.headers.get('x-sg-cdn')
try:
    for p in paths: p.write_text('before-'+name)
    for url in urls:
        print('Warming',url,get(url),flush=True)
        print('Cached',get(url),flush=True)
    for p in paths: p.write_text('after-'+name)
    for url in urls: print('Before purge',get(url),flush=True)
    result=subprocess.run(['site-tools-client','-j','domain-all','update','id=arkbyreno.com','flush_cache=1','path=/(.*)'],capture_output=True,text=True,timeout=60)
    print('Purge exit',result.returncode,'response',result.stdout,'stderr',result.stderr,flush=True)
    deadline=time.monotonic()+180
    while True:
        observed=[get(url) for url in urls]
        print('After purge',observed,flush=True)
        if all(v[0]=='after-'+name for v in observed):
            print('PASS: cached HTML and static files both refreshed.',flush=True); break
        if time.monotonic()>=deadline: raise SystemExit('FAIL: CDN continued serving old files')
        time.sleep(15)
finally:
    for p in paths: p.unlink(missing_ok=True)
