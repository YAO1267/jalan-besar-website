from pathlib import Path
def read(f):return Path(f).read_text(encoding='utf-8-sig')
def write(f,s):Path(f).write_text(s,encoding='utf8')
s=read('app.js')
s=s[:s.index('function art')]+s[s.index('const $'):]
s=s[:s.index('btn(`<svg')]+"""btn(facade+'Besar Trails','go(5)','logo')"""+s[s.index("+'<nav>"):]
s=s.replace("btn(icon(4),'go(4)','round'","btn(icon(4)+'My journey','go(4)','profile'").replace("['Explore'","['Map'").replace("n===0?explore()", "n===5?cover():n===0?explore()").replace("if(!n)mapEvents()", """document.body.dataset.page=n
 if(n===5)changeFrame(0)
 if(!n)mapEvents()
 $('main').tabIndex=-1
 $('main').focus({preventScroll:true})""").replace("art(i,'thumb')","'<b class=number>'+ (filter===3?route.indexOf(i)+1:i+1)+'</b>'+art(i,'thumb')").replace("'<h1>My journey</h1>","'<h1>My journey</h1><p>'+ (state.used?'Sticker pack redeemed':state.stamps.length>=3?'Sticker pack ready to collect':(3-state.stamps.length)+' more stamps for a sticker pack')+'</p>").replace('art(i)+\'<div class="eyebrow">Stop','art(i)+\'<div class="eyebrow">Stop')
s=s.replace("'<h1>Make it yours","'<h1>Make it yours").replace("'<article class=\"card\">'+art(i)+'<small>'","'<article class=\"card\">'+art(i)+'<div><small>'").replace("+'\u003c/article>').join('')+'</div>'","+'</div></article>').join('')+'</div>'")
write('app.js',s)
write('showdown.js',read('showdown.js').replace('go(0)','go(5)').replace('One neighbourhood. A new take on an old trade.','Quarterly design competition. Reimagine a local trade with a neighbourhood maker.'))
write('build.cjs',read('build.cjs').replace("fs.writeFileSync","fs.cpSync('assets','dist/assets',{recursive:true})\nfs.writeFileSync").replace("${read('app.js')","${read('guide.js')}\\n${read('app.js')"))
s=read('map.js').replace('31:19+k%3*4','[27,35,29,24,33][id]:16+k%4*4').replace('for(let i=0;i<3;i++){\n let t=(i+.5)/3','const bays=id>=0?2+id%3:2+k%2;for(let i=0;i<bays;i++){\n let t=(i+.5)/bays').replace("const ridge=", """if(k%4===1||id===0||id===4){
 rect(x,y,a,b,front,z);rect(x+2,y+2,a-4,b-4,'#a0a6a4',z+.3)
 rect(x+5,y+4,8,10,'#fff9e9',z+1);return
 }
 const ridge=""").replace('k%9===0','k%7===0||k%11===3').replace("el.style.left=", "el.dataset.shop=shops[i][7];el.style.left=")
write('map.js',s)
