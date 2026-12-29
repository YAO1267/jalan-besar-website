from pathlib import Path
def edit(f,pairs):
 p=Path(f);s=p.read_text(encoding='utf-8-sig')
 for a,b in pairs:
  assert a in s,a
  s=s.replace(a,b)
 p.write_text(s,encoding='utf8')
edit('explore.js',[
 ('<div id="focusStop" hidden></div>',''),('<aside><div class="row">','<aside><div id="focusStop" hidden></div><div class="row">'),
 ("$('#focusStop').hidden=false","$('#focusStop').hidden=false;$('aside').scrollTop=0;$('#focusStop button').focus({preventScroll:true})"),
 ("$('#focusStop').hidden=true","$('#focusStop').hidden=true;$('.terrain canvas')?.focus({preventScroll:true})"),
 ('let stage,flat','let fresh=false,stage,flat'),
 ('resetTour(){touring','resetTour(){fresh=true;touring'),
 ('stage=createStage(host)','if(fresh){keepCamera=null;fresh=false;selected=stops()[0]??0}stage=createStage(host)'),
 ('if(flat){updateSearch','if(flat){touring=false;updateSearch'),
 ('if(!bar)return','if(!bar)return'),
 ('stage.cancel();else stage.visit','stage.cancel();else stage.visit'),
 ('if(touring&&route.includes(selected))chooseStop(selected)','if(touring&&route.includes(selected))chooseStop(selected)'),
 ('if(flat||!stage)return detail(i)','if(flat||!stage)return detail(i)'),
 ('<div id="help">','<div id="help">'),
 ('<div class="actions">${filter===3?', '<div class="actions">${filter===3?')])
edit('explore3d.js',[
 ('return {mode:1,x:r.x,z:r.z,y:1.84,yaw:Math.atan2(r.x-p.x,r.z-p.z),pitch:-.3,d:0}',"""const yaw=Math.atan2(r.x-p.x,r.z-p.z)
 const dist=clamp(12,r.dist-r.l.width*.33,r.dist+r.l.width*.4)
 return {mode:1,x:p.x+Math.sin(yaw)*dist,z:p.z+Math.cos(yaw)*dist,y:1.84,yaw,pitch:-Math.atan((p.h*.46-1.84)/dist),d:0}"""),
 ('el.hidden=!ids.includes','el.hidden=(pose.mode===1&&distance<24)||!ids.includes'),
 ('if(filter===3&&route.length){','let line;if(filter===3&&route.length){'),('const line=new T.Line','line=new T.Line'),
 ('const top=camera.position.y>65','const top=camera.position.y>65;if(line)line.visible=top'),
 ('camera.aspect=w/h;camera.fov=narrow()?72:58','camera.aspect=w/h;camera.fov=narrow()?72:60'),
 ('const span=a.distanceTo(b),lift=span>38?Math.min(118,span*.4+24):Math.min(17,span*.4)','const span=a.distanceTo(b),lift=span>38?Math.min(118,span*.4+24):0'),
 ('const slide=span>38?clamp((t-.18)/.64,0,1):t','const slide=span>38?clamp((t-.21)/.58,0,1):t'),
 ('if(!i)return travel','if(!i){if(!touring)leaveStop();return travel'),('wholeRoute():overview(selected))','wholeRoute():overview(selected))}'),
 ('if(!pose)pose=keepCamera|| (filter===3&&route.length?wholeRoute():overview(selected))}', 'if(!pose)pose=keepCamera|| (filter===3&&route.length?wholeRoute():overview(selected))'),
 ('function mode(m){','function mode(m){\n if(!touring)leaveStop();'),
 ('const r=nearestLane(lanes,x,z)\n travel({...walkPose(selected),x:r.x,z:r.z,yaw:pose.mode===0?yaw:pose.yaw})','const r=nearestLane(lanes,x,z)\n if(Math.hypot(x-stores[selected].x,z-stores[selected].z)<15)travel(walkPose(selected));else travel({...walkPose(selected),x:r.x,z:r.z,yaw})'),
 ('if(pose.mode===0)pose.d=clamp(pose.d*(1+k*.17),23,780)','if(pose.mode===0)pose.d=clamp(pose.d*(1+k*.17),25,780)'),
 ('const ids=queryStores(),taken=[]','const ids=queryStores(),taken=[]'),
 ('Math.sin(Math.PI*t)','Math.sin(Math.PI*t)'),
 ('function cancel(){cancelAnimationFrame(raf);raf=0}',"""function cancel(){cancelAnimationFrame(raf);raf=0}""")])
edit('district.js',[
 ("sign(0,1.42,1.52","sign(-w*.53,2.15,1.52"),
 ('rod(0,.76,1.49,.062,1.3','rod(-w*.53,1.1,1.49,.062,2.1'),
 ('for(const l of lanes){\n if(l.length<10','for(const p of stores){\n align(p.x,p.z,p.a);tree(-p.w/2-2.8,1.4,5);tree(p.w/2+2.8,1.4,5.6)\n}\nfor(const l of lanes){\n if(l.length<10'),
 ('asphalt.repeat.set(16,1)','asphalt.repeat.set(2,1)')])

