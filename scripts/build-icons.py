from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
import re,hashlib,json
root=Path(__file__).resolve().parents[1]
css=(root/'assets/vendor/bootstrap-icons/bootstrap-icons.css').read_text()
used=set()
for p in [*root.glob('*.html'),*(root/'assets/js').glob('*.js'),root/'assets/css/main.css']:
 used.update(re.findall(r'\bbi-[a-z0-9-]+',p.read_text()))
rules={name:(code,rule) for rule,name,code in re.findall(r'(\.(bi-[\w-]+)::before\s*\{\s*content:\s*"\\([a-f0-9]+)";\s*\})',css)}
selected={name:rules[name] for name in sorted(used) if name in rules}
font=TTFont(root/'assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff2');opts=subset.Options();opts.flavor='woff2';sub=subset.Subsetter(options=opts);sub.populate(unicodes=[int(code,16) for code,_ in selected.values()]);sub.subset(font)
out=root/'assets/vendor/bootstrap-icons/fonts/bootstrap-icons-site.woff2';font.save(out)
digest=hashlib.sha256(out.read_bytes()).hexdigest()[:16]
base=css[:css.index('.bi-123::before')];base=re.sub(r'font-display: block','font-display: swap',base);base=re.sub(r'src:.*?;',f'src: url("./fonts/bootstrap-icons-site.woff2?v={digest}") format("woff2");',base,flags=re.S)
(root/'assets/vendor/bootstrap-icons/bootstrap-icons-site.css').write_text(base+'\n'.join(rule for _,rule in selected.values())+'\n')
(root/'assets/data/site-icons.json').write_text(json.dumps(sorted(selected),indent=2)+'\n')
print(len(selected),'icons;',out.stat().st_size,'font bytes')
