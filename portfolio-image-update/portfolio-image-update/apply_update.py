from pathlib import Path
import re, shutil, subprocess, sys
source = Path(__file__).resolve().parent
repo = Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path.cwd()
html = repo / 'index.html'
css = repo / 'style.css'
if not html.is_file() or not css.is_file(): raise SystemExit('Run from portfolio repository or pass its directory.')
s = html.read_text(encoding='utf-8')
for project, asset, extra, alt in [('SPARE INTELLIGENCE','spare-intelligence.webp','spare-preview','Spare Intelligence generated dashboard concept; illustrative figures'),('ORGANIC','organic.webp','organic-preview','Organic application screenshot supplied by developer')]:
    pattern = r'(<article class="project[^"
]*">)(.*?)(</article>)'
    def update(m):
        body=m.group(2)
        if not re.search(r'<h3[^>]*>.*?'+re.escape(project)+r'</h3>',body,re.S): return m.group(0)
        preview=f'<div class="preview has-image {extra}"><img src="assets/{asset}" alt="{alt}" loading="lazy" decoding="async"></div>'
        body,n=re.subn(r'<div class="preview[^"]*">.*?(?=<div class="project-body">)',preview,body,count=1,flags=re.S)
        if not n: raise SystemExit('Preview not found: '+project)
        if project=='SPARE INTELLIGENCE' and 'AI-generated concept' not in body:
            body=body.replace('<div class="project-body">','<div class="project-body"><p class="note image-disclosure">AI-generated concept preview · illustrative data, not measured results.</p>',1)
        return m.group(1)+body+m.group(3)
    s=re.sub(pattern,update,s,flags=re.S)
    if f'assets/{asset}' not in s: raise SystemExit('Project not found: '+project)
(repo/'assets').mkdir(exist_ok=True)
for image in (source/'assets').glob('*.webp'): shutil.copy2(image,repo/'assets'/image.name)
html.write_text(s,encoding='utf-8')
styles=css.read_text(encoding='utf-8')
marker='/* Project preview sizing update */'
if marker not in styles:
    css.write_text(styles+'\n'+marker+'\n.project .spare-preview,.project .organic-preview{aspect-ratio:16/9;display:flex;align-items:center;justify-content:center}.project .spare-preview img,.project .organic-preview img{width:100%;height:100%;object-fit:contain;display:block}.project .spare-preview{background:#e8ddd0}.project .organic-preview,.project .organic-preview img{background:#132e20}.project .spare-preview img{background:#e8ddd0}.image-disclosure{font-size:12px;margin:0 0 12px}\n',encoding='utf-8')
print('Both project images updated. Review index.html in browser.')
