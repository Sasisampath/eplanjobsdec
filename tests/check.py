import json, re, subprocess
from pathlib import Path
from urllib.parse import urlparse
from html.parser import HTMLParser
from PIL import Image
root = Path(__file__).resolve().parents[1]
data=json.loads((root/'jobs.json').read_text()); jobs=data['jobs']
checks=[]
def check(name, result):
 assert result,name
 checks.append(name)
check('90 verified listings with unique IDs and URLs',len(jobs)==data['portalCount']==90 and len({j['id'] for j in jobs})==len({j['url'] for j in jobs})==90)
check('84 exact unique titles; repeated requisitions preserved',len({j['title'] for j in jobs})==84)
for j in jobs:
 u=urlparse(j['url'])
 assert u.scheme=='https' and u.hostname=='eplane.zohorecruit.in' and u.path.startswith('/jobs/Careers/'+j['id']+'/')
 assert j['verifiedAt']==data['checkedAt'] and j['location']=='Chennai, Tamil Nadu, India' and j['employment']=='Full-time'
check('all 90 official URLs validated and metadata consistent',True)
check('no unverified fresher classifications',all('freshers' not in j['experienceBands'] for j in jobs))
check('11 verified populated editorial categories',len({j['category'] for j in jobs})==11)
check('JS data matches structured snapshot',json.loads((root/'jobs.js').read_text().split('window.EPLANE = ',1)[1].removesuffix(';\n'))==data)
for name in ['jobs.js','app.js']:subprocess.run(['node','--check',str(root/name)],check=True)
check('JavaScript syntax',True)
class Parser(HTMLParser):
 def __init__(self): super().__init__(); self.ids=[]; self.files=[]; self.links=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  if tag in ['script','img'] and 'src' in a:self.files.append(a['src'])
  if tag=='link' and 'href' in a:self.files.append(a['href'])
  if tag=='a' and 'href' in a:self.links.append(a['href'])
p=Parser();p.feed((root/'index.html').read_text())
check('HTML IDs unique',len(p.ids)==len(set(p.ids)))
check('all local scripts, images and CSS exist',all((root/f).is_file() for f in p.files))
check('internal anchors resolve',all(link[1:] in p.ids for link in p.links if link.startswith('#')))
check('social cover is 1200x630',Image.open(root/'cover.png').size==(1200,630))
check('authentic source assets decode',all(Image.open(root/x).width>0 for x in ['assets/eplane-prototype.webp','assets/pib-announcement.jpg','assets/sasi.webp']))
check('Vercel static root configuration',json.loads((root/'vercel.json').read_text())['outputDirectory']=='.')
print(json.dumps({'staticPassed':len(checks),'checks':checks},indent=2))
