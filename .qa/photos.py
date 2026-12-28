import urllib.request as u,re,html
def fetch(url):
 return u.urlopen(u.Request(url,headers={'User-Agent':'BesarTrails/1.0 student project'}),timeout=15).read()
if __name__=='__main__':
 page=fetch('https://commons.wikimedia.org/wiki/Category:Jalan_Besar,_Singapore').decode()
 names=list(dict.fromkeys(re.findall('href="/wiki/(File:[^"]+)',page)))
 open('names','w').write('\n'.join(names))
 for i,n in enumerate(names): print(i,n[:55])
