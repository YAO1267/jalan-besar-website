from pathlib import Path
p=Path('explore.js')
s=p.read_text(encoding='utf8').replace('of ${shops.length} stamps</p>',"""of ${shops.length} stamps ${flat?'':btn('Fit stops','stage?.fit()','quiet fit')}</p>""").replace('function beginTour(){touring','function beginTour(){if(!stage)return;updateSearch("");$("aside input").value="";touring')
s=s.replace("$('#focusStop').hidden=false","$('#focusStop').hidden=false").replace('if(flat||!stage)return detail(i)','if(flat||!stage)return detail(i);paused=false')
s=s.replace('if(flat){touring=false;updateSearch','if(flat){touring=false;updateSearch').replace("if(touring&&route.includes(selected))chooseStop(selected)","if(touring&&route.includes(selected))chooseStop(selected)")
p.write_text(s,encoding='utf8')
p=Path('explore3d.js')
s=p.read_text(encoding='utf8').replace('function wholeRoute(){\n const pts=route.map','function wholeRoute(ids=route){\n const pts=ids.map').replace('size.z*1.36,size.x*1.55','size.z*1.5,size.x*1.65')
s=s.replace('return {visit,mode,control','''return {fit(){const ids=queryStores();if(ids.length){leaveStop();travel(ids.length===1?overview(ids[0]):wholeRoute(ids))}},visit,mode,control''')
s=s.replace("function visit(i){travel(walkPose(i),1100)}","function visit(i){highlight(-1);travel(walkPose(i),1100)}")
s=s.replace('camera.updateProjectionMatrix()','camera.updateProjectionMatrix()').replace('labels();render()\n }\n resize()', 'labels();if(!raf)render()\n }\n resize()')
s=s.replace("const r=nearestLane(lanes,x,z)\n if(r.dist>r.l.width*.44){x=r.x;z=r.z}","""const r=nearestLane(lanes,x,z)
 if(r.dist>r.l.width*.44){x=r.x;z=r.z}
 if(Math.hypot(x-pose.x,z-pose.z)>7)return""")
s=s.replace("function render(){\n camera.position.copy(point(pose))","""function render(){
 // Maintain clearance over high roofs during tight orbit gestures.
 if(pose.mode===0){
 const eye=point(pose)
 if(eye.y<41){
 let clear=0
 for(const [id,level,g] of plots){
 let inside=false
 for(let i=0,j=g.length-1;i<g.length;j=i++){
 const [x,z]=g[i],[X,Z]=g[j]
 if((z>eye.z)!==(Z>eye.z)&&eye.x<(X-x)*(eye.z-z)/(Z-z)+x)inside=!inside
 }
 if(inside)clear=Math.max(clear,Math.min(36,3.35*(level||2+id%3)+.9)+3)
 }
 pose.y=Math.max(4,clear-pose.d*Math.sin(pose.pitch))
 }}
 camera.position.copy(point(pose))""")
s=s.replace("const span=a.distanceTo(b),lift=span>38?Math.min(118,span*.4+24):0","const span=a.distanceTo(b),lift=span>38?Math.min(118,span*.4+24):span>12?13:0")
s=s.replace("const ids=queryStores(),taken=[]","const ids=queryStores(),taken=[]").replace("if(el.hidden)continue","if(el.hidden)continue")
s=s.replace("if(!i){if(!touring)leaveStop();","if(!i){leaveStop();")
s=s.replace("let pose,raf=0","let pose,raf=0")
p.write_text(s,encoding='utf8')
p=Path('.qa/phaseflows.cjs')
s=p.read_text(encoding='utf-8-sig').replace('2500','12000').replace('await p.locator(\'.pin\').nth(i).click()',"""await p.waitForFunction(()=>!!stage)
 await p.locator('[data-stop] button').nth(i).click()""").replace("await click('Plan a trail');","await click('Explore');await p.waitForFunction(()=>!!stage);await click('Plan a trail');").replace("await check('route.length===3')","await check('route.length===3');await p.waitForFunction(()=>!!stage)").replace("for(let s of ['Clear','Zoom in','Zoom out','Reset view','Unvisited','All stops'])await click(s)","for(let s of ['Clear','Zoom in','Zoom out','Reset view','Unvisited','All stops']){await click(s);await p.waitForFunction(()=>!!stage)}")
p=Path('.qa/integrated.cjs');p.write_text(s,encoding='utf8')

