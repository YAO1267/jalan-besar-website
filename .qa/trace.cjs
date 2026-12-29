const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});try{
for(const width of [1440]){
 const p=await b.newPage({viewport:{width,height:850},reducedMotion:'reduce'})
 await p.goto('file:///F:/proid/BesarTrails/dist/index.html')
 await p.evaluate(()=>document.fonts.ready)
 if(width===1440||width===390)await p.screenshot({path:'../../Preview-'+width+'.jpg',quality:94})
 for(let i=0;i<5;i++){
 await p.locator('.directory button').nth(i).click({timeout:3000})
 await p.waitForTimeout(350);console.log(await p.evaluate(()=>[scrollY,document.activeElement.id,...Array.from(document.querySelectorAll('.story'),el=>[el.offsetTop,el.offsetHeight])]))
 console.log(width,i,await p.evaluate(i=>Math.abs(document.querySelector('#story'+i).getBoundingClientRect().top),i))
 if(width===1440&&i===0)await p.screenshot({path:'../../Chapter-street.jpg',quality:94})
 await p.keyboard.press('Control+Home')
 await p.waitForTimeout(80)
 }
 await p.getByRole('button',{name:'Walk through time',exact:false}).click({timeout:2000})
 await p.waitForTimeout(350);console.log(await p.evaluate(()=>[scrollY,document.activeElement.id,...Array.from(document.querySelectorAll('.story'),el=>[el.offsetTop,el.offsetHeight])]))
 await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(350);console.log(await p.evaluate(()=>[scrollY,document.activeElement.id,...Array.from(document.querySelectorAll('.story'),el=>[el.offsetTop,el.offsetHeight])]))
 assert(await p.evaluate(()=>scrollY===0))
 console.log(width,'passed')
 await p.close()
}
}finally{await b.close()}})()


