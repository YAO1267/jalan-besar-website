from photos import *
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageOps
def get(i):
 try:
  n=open('names').read().splitlines()[i]
  p=fetch('https://commons.wikimedia.org/wiki/'+n).decode()
  open(str(i)+'.html','w',encoding='utf8').write(p)
  url=re.search('https://upload.wikimedia.org/wikipedia/commons/./../[^" ]+?\.[jJ][pP][gG]',p)[0]
  open(str(i)+'.jpg','wb').write(fetch(url))
  ImageOps.exif_transpose(Image.open(str(i)+'.jpg')).resize((230,185)).save(str(i)+'.png')
  print(i,'ok')
 except Exception as e: print(i,e)
list(ThreadPoolExecutor(5).map(get,[13,14,7,4,5,6,0,1,12]))
