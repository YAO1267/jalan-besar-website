from pathlib import Path
import json
def pt(a):return [round((a['lon']-103.859)*111166,2),round((1.31-a['lat'])*111195,2)]
plots=[]
for w in json.load(open('.qa/area.json'))['elements']:
 g=[pt(a) for a in w['geometry']][:-1]
 if len(g)<3:continue
 plots.append([w['id'],int(float(w['tags'].get('building:levels') or 0)),g])
Path('assets/plots.js').write_text('const plots='+json.dumps(plots,separators=(',',':')))
for w in plots:
 if w[0] in [439272342,439272371,769637283,736430156,439272332]:print(w)
p=Path('../Tyrwhitt-Preview/street.js').read_text(encoding='utf-8-sig')
s=p[:p.index('  hardware();')]+p[p.index('  const spray ='):p.index('  for (const x of [-39')]+ '\n// DISTRICT\n'+p[p.index('  const buildings ='): ]
s=s.replace('function buildStreet(scene)','function buildStreet(scene,stores,lanes)').replace('const frontage = plot[4][0] - plot[3][0];','const frontage = 7.78;')
s=s.replace('  let ox','  let transform=new T.Matrix4();\n  let ox').replace('tmp.matrix.clone()', 'tmp.matrix.clone().premultiply(transform)').replace('scene.add(face);','face.applyMatrix4(transform);scene.add(face);')
s=s.replace('let j = 0; j < 6; j++) {\n      let a = j','let j = 0; j < 4; j++) {\n      let a = j').replace('k < 9; k++','k < 5; k++').replace('p < 3; p++','p < 2; p++')
Path('district.js').write_text(s,encoding='utf8')
