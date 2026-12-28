from pathlib import Path
def edit(f,*pairs):
 p=Path(f)
 s=p.read_text(encoding='utf-8-sig')
 for a,b in pairs:
  assert a in s,a
  s=s.replace(a,b)
 p.write_text(s,encoding='utf8')
edit('app.js',("modal(art(i)+'<div","modal(streetNote(i)+'<div"),('save();go(2)\n}',"save();go(2);document.querySelectorAll('.stamp')[i].classList.add('fresh')\n}"),("if(!dlg.open)dlg.showModal();","if(!dlg.open)dlg.showModal();else dlg.querySelector('button').focus();"),("'<h3>","'<h3>"),("My workshops</h3>'+sessions","My workshops</h3><div>'+sessions"),(".join('')+'<p>'+btn('Browse workshops'",".join('')+'</div><p>'+btn('Browse workshops'"),('class="pin"','class="pin"'))
edit('showdown.js',(':art(e.id)',':exhibit(e.id)'),("card\\\">'+art(2)" if False else """card">'+art(2)""","""card">'+exhibit(2)"""))
edit('guide.js',(".replace('<g transform','<g transform')",""),("btn('Credits','credits()'","btn('Credits','credits()'"))
