from pathlib import Path
from PIL import Image
im=Image.open('.qa/0.jpg')
im.thumbnail((1500,1500))
im.save('assets/0.webp',quality=84)
p=Path('guide.js')
s=p.read_text(encoding='utf8').replace("three-storey shophouse']","three-storey shophouse'],\n [0,'Jalan Besar, Jan 2006','Jalan_Besar,_Jan_06.JPG','Sengkang',null,'Traffic along Jalan Besar in January 2006']")
s=s.replace('<br><a href="https://creativecommons','<br>${v?`<a href="https://creativecommons').replace('</a></p>`).join','</a>`:"Free use for any purpose"}</p>`).join').replace(' / 03　',' / 04　')
s=s.replace('function credits(){','function credits(stop){').replace("</small>')","</small>'+(stop===undefined?'':btn('Back to shop','detail('+stop+')','pill')))").replace("btn('Credits','credits()'","btn('Credits','credits('+i+')'")
p.write_text(s,encoding='utf8')
p=Path('style.css')
s=p.read_text(encoding='utf8').replace('.post{top:-78vw;left:81%;width:23vw;min-width:0}', '.post{top:-8vw;left:86%;width:22vw;min-width:0}').replace('@media(max-width:740px){.post{top:-12vw;left:86%;width:22vw}}','').replace('color: #68756b','color: #495665').replace('font-family: Georgia, serif;', 'font-family: Sign, sans-serif;')
p.write_text(s+'\n@media(max-width:365px){.intro button{padding:12px 9px}.post{top:-4vw}.credit{font-size:11px}.next,.prev{width:40px;height:40px}}\n@media(max-height:760px){.pin:after{display:none}}\n',encoding='utf8')
