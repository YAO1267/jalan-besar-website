from pathlib import Path
def edit(f,*pairs):
 p=Path(f)
 s=p.read_text(encoding='utf-8-sig')
 for a,b in pairs:
  assert a in s,a
  s=s.replace(a,b)
 p.write_text(s,encoding='utf8')
edit('map.js',("ids.forEach(i=>{","""const pins=[]
 ids.forEach(i=>{"""),("m.getElement().setAttribute","pins.push([i,m]);m.getElement().setAttribute"),('const resetBtn=',"""// Leave the tip at the building. Fan the clickable labels away from nearby stops.
 function separate(){
 const placed=[]
 for(const [id,m] of pins){
 const origin=map.latLngToLayerPoint(sites[id])
 let candidate=origin
 for(let d=0;d<=150;d+=5){
 candidate=origin.add([d*(id===4||id===1?-1:1),0])
 if(placed.every(p=>Math.abs(p.x-candidate.x)>=46||Math.abs(p.y-candidate.y)>=46))break
 }
 placed.push(candidate)
 const shift=candidate.x-origin.x
 m.getElement().style.marginLeft=(shift-22)+'px'
 m.getElement().style.setProperty('--arm',-shift+'px')
 }
 }
 separate();map.on('zoomend',separate)
 const resetBtn="""),('iconSize:[32,36],iconAnchor:[16,36]','iconSize:[44,44],iconAnchor:[22,44]'))
edit('style.css',('rgba(3,27,26,.46) 40%,transparent 66%','rgba(3,27,26,.57) 48%,transparent 72%'),('#031612a8,transparent 23%','#031612d9,transparent 25%'))
edit('app.js',('Object.assign(state, JSON.parse(localStorage.getItem(storageKey) ?? (season.id==="01"?localStorage.getItem("besar1"):null)));','''const current=localStorage.getItem(storageKey)
const legacy=season.id==='01'&&!current?localStorage.getItem("besar1"):null
Object.assign(state,JSON.parse(current??legacy))
if(legacy)localStorage.setItem(storageKey,legacy)'''),('art(i, "seal") + a[7]','art(i, "seal") + a[7]+(state.stamps.includes(i)?" ✓":"")'),('dlg.scrollTop = 0;',"""dlg.setAttribute('aria-label',dlg.querySelector('h2')?.textContent||'Street photographs')
  dlg.scrollTop = 0;"""))
edit("showdown.js",('scrollTo(0, y);',"""scrollTo(0,y);document.querySelectorAll('.gallery .actions button:first-child')[i]?.focus({preventScroll:true});"""),("'<div class=\"eyebrow\">Heritage Showdown · Jalan Besar</div><h2>'","'<div class=\"eyebrow\">Heritage Showdown · '+(e.img?'Your submission':'Sample entry · AI concept')+'</div><h2>'"))
edit('campaign.js',('frame=3;changeFrame(0)','frame=3;changeFrame(0)'),('id="timewalk"','id="timewalk" tabindex="-1"'),('document.getElementById(\'timewalk\').scrollIntoView()',"""document.getElementById('timewalk').focus({preventScroll:true});document.getElementById('timewalk').scrollIntoView()"""))

