from pathlib import Path
def get(f):return Path(f).read_text(encoding="utf-8-sig")
def put(f,s):Path(f).write_text(s,encoding="utf8")
a=get("app.js")
g=get("guide.js")
s=get("showdown.js")
put("season.js",a[:a.index("const keys")]+s[:s.index("function entries")]+"""const season={id:'01',title:'A Journey Through Time',period:'Jan – Mar 2027',city:'Jalan Besar, Singapore',
dates:['2027-01-01','2027-02-01','2027-02-21','2027-03-01','2027-03-26','2027-03-31','2027-04-01'],
sites:[[1.311590,103.860366],[1.310808,103.859170],[1.311690,103.859602],[1.308011,103.858066],[1.311722,103.859190]]}
const storageKey='besar:season:'+season.id
""")
put("guide.js",g[:g.index("function cover")]+g[g.index("const motifs"):g.index("function exhibit")])
a=a[a.index("const keys"):a.index("function go(")]+a[a.index("function challenge"):a.index("function journey")]+a[a.index("function resetDemo"):]
a=a.replace('"Map"','"Explore"').replace('localStorage.getItem("besar1")','localStorage.getItem(storageKey) ?? (season.id==="01"?localStorage.getItem("besar1"):null)').replace('setItem("besar1",','setItem(storageKey,').replace('localStorage.removeItem("besar1");','localStorage.removeItem(storageKey);if(season.id==="01")localStorage.removeItem("besar1");')
a=a.replace('art(i) +','art(i,"seal") +',1).replace('art(i) +','craft(j) +').replace('<h1>Make it yours</h1><p>Small workshops hosted by neighbourhood makers.</p>','<h1>Workshops</h1><p>Make a piece of Jalan Besar. Proposed sessions with AI concept images.</p>').replace('Sample sessions<select','Available demo sessions · Singapore time<select').replace('state.books[j] +','esc(state.books[j]) +').replace('phase=0;go(3)','show(1)').replace('JALAN BESAR &nbsp; 01 / 27','Season 01 · A Journey Through Time').replace('filter=2;go(0)','filter=2;route=[];go(0)')
put("app.js",a)
s=s[s.index("function entries"):s.index("function showdown")]+s[s.index("function photo"):]
put("showdown.js",s.replace('exhibit(e.id)','craft(sessions.findIndex(a=>a[0]===e.id),true)').replace('phase = 1;', 'phase = 2;').replace('go(5);','').replace('e.img +','esc(e.img) +'))
put('build.cjs',get('build.cjs').replace('<style>', '<link rel="stylesheet" href="assets/leaflet.css"><script src="assets/leaflet.js"></script><script src="assets/roads.js"></script><style>').replace("${read('map.js')}","${read('season.js')}\\n${read('map.js')}").replace('</script></body>',"\\n${read('campaign.js')}</script></body>"))
