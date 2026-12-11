import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { transform } from 'esbuild';

test('deployed stylesheet includes the current source cascade',async()=>{
  const source=await readFile('assets/css/main.css','utf8');
  const {code}=await transform(source,{loader:'css',minify:true,target:['chrome100','safari15.4','firefox100']});
  assert.equal(await readFile('assets/css/main.min.css','utf8'),code,'Run npm run build:styles after editing main.css');
});
test('every referenced Bootstrap icon has a rule in the deployed subset',async()=>{
  const original=await readFile('assets/vendor/bootstrap-icons/bootstrap-icons.css','utf8');
  const generated=await readFile('assets/vendor/bootstrap-icons/bootstrap-icons-site.css','utf8');
  const known=new Set([...original.matchAll(/\.(bi-[\w-]+)::before/g)].map(m=>m[1]));
  const included=new Set([...generated.matchAll(/\.(bi-[\w-]+)::before/g)].map(m=>m[1]));
  const pages=(await readdir('.')).filter(n=>n.endsWith('.html'));
  const scripts=(await readdir('assets/js')).filter(n=>n.endsWith('.js')).map(n=>'assets/js/'+n);
  for(const file of [...pages,...scripts,'assets/css/main.css']) {
    for(const [name] of (await readFile(file,'utf8')).matchAll(/\bbi-[a-z0-9-]+/g))
      if(known.has(name))assert.ok(included.has(name),`Missing ${name} used by ${file}; regenerate scripts/build-icons.py`);
  }
});
