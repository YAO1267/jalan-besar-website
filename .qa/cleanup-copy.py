from pathlib import Path
def update(name,changes):
 p=Path(name)
 s=p.read_text(encoding='utf-8-sig')
 for old,new in changes:
  assert old in s,old
  s=s.replace(old,new)
 p.write_text(s,encoding='utf8')
update('explore.js',[(' <section class="terrain">',' </aside>\n <section class="terrain">'),('Illustration · <a','<a')])
update('campaign.js',[('Five proposed stops','Five stops'),('AI concept · ',''),('Side A, Jalan Besar · AI concept','Side A, Jalan Besar'),('<small>AI campaign artwork</small>','<small>${season.period}</small>'),(': "AI concept artwork"',': ""'),('Reset demo','Reset progress'),('Student prototype · Sample activities saved in this browser','Your progress is saved in this browser.')])
update('app.js',[('Show your passport at a participating stop. This is a sample reward.','Mark your sticker pack as collected in this passport.'),('Demo booking confirmed','Session saved to My journey'),('Available demo sessions','Available sessions'),('Book demo session','Save session'),('View booking','View session'),('Cancel booking','Remove session')])
update('showdown.js',[('You’re registered','Your entry pass'),('Show this pass to the maker before you start. Demo registration only.','Your pass is saved in this browser.'),('Sample entry · AI concept','Season 01 creation'),('　 /　 Demo preview of all stages',''),('Sample winner · People’s choice','People’s choice preview'),('This preview is independent of demo votes.','This preview is independent of your votes.'),(' Sample entries use AI concept images.','')])
