"""Check local dependencies and fetch missing ones."""
from hashlib import sha256
from pathlib import Path
from subprocess import run

Path('build').mkdir(exist_ok=True)
for name,url,digest in [
    ('gsap.min.js','https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js',
     'c174bfce53a729418d57a8ad8625e7247c793a22fef8e2851e3cfa3de9cd8280'),
    ('oswald.ttf','https://raw.githubusercontent.com/google/fonts/97b86ff6f36da243cc5de16185f9e82eebec2970/ofl/oswald/Oswald%5Bwght%5D.ttf',
     '5b38c246e255a12f5712d640d56bcced0472466fc68983d2d0410ec0457c2817')]:
    target=Path('build',name)
    if not target.exists() or sha256(target.read_bytes()).hexdigest()!=digest:
        temp=target.with_suffix('.part')
        run(['curl','-fsSL','--retry','3',url,'-o',str(temp)], check=True)
        if sha256(temp.read_bytes()).hexdigest()!=digest:
            raise ValueError(f'Unexpected file contents at {url}')
        temp.replace(target)
    print('Verified',name)
