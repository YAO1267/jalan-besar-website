const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});try{
for(const width of [1440,390,1024,768,320]){
 const p=await b.newPage({viewport:{width,height:850},reducedMotion:'reduce'})
 await p.goto('file:///F:/proid/BesarTrails/dist/index.html')
 await p.evaluate(()=>document.fonts.ready)
 if(width===1440||width===390)await p.screenshot({path:'../../Preview-'+width+'.jpg',quality:94})
 for(let i=0;i<5;i++){
 await p.locator('.directory button').nth(i).click({timeout:3000})
 await p.waitForTimeout(100)
 assert(await p.evaluate(i=>Math.abs(document.querySelector('#story'+i).getBoundingClientRect().top)<2,i))
 if(width===1440&&i===0)await p.screenshot({path:'../../Chapter-street.jpg',quality:94})
 await p.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
 await p.waitForTimeout(80)
 }
 await p.getByRole('button',{name:'Walk through time',exact:false}).click({timeout:2000})
 await p.waitForTimeout(100)
 await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(100)
 assert(await p.evaluate(()=>scrollY===0))
 console.log(width,'passed')
 await p.close()
}
}finally{await b.close()}})()

