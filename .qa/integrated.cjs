const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'})
try{
for(const width of [1366,390]){
const p=await browser.newPage({viewport:{width,height:850}})
p.setDefaultTimeout(12000)
p.on('pageerror',e=>console.log(e.message))
const click=s=>p.getByRole('button',{name:s,exact:true}).last().click()
const check=async s=>assert(await p.evaluate(s),s)
await p.goto('file:///F:/proid/BesarTrails/dist/index.html')
await click('Next photograph');await click('Previous photograph');await click('Photo credits');await click('Close')
await click('Explore');await p.waitForFunction(()=>!!stage);await click('Plan a trail');await click('Show my trail');await check('route.length===3');await p.waitForFunction(()=>!!stage)
for(let s of ['Clear','Zoom in','Zoom out','Reset view','Unvisited','All stops']){await click(s);await p.waitForFunction(()=>!!stage)}
for(let i=0;i<5;i++){
 await p.waitForFunction(()=>!!stage)
 await p.locator('[data-stop] button').nth(i).click()
 if(!i)await p.screenshot({path:width+'-profile.jpg'})
 await click('Stamp challenge')
 await p.locator('.answer').nth(1-i%2).click()
 await p.locator('.answer').nth(i%2).click()
 await click('Simulate QR scan')
 if(i===2){await click('Redeem');await click('Confirm collection')}
 await click('Explore')
}
await check('state.used&&state.stamps.length===5')
await p.locator('nav button').nth(1).click()
for(let i=0;i<3;i++){
 await p.locator('article button').nth(i).click()
 await click('Save session');await click('Close')
}
await click('My journey');await click('Make a mixtape');await click('Remove session')
await check('!state.books[1]')
await click('View Showdown');await click('Participate');await click('Register for free');await click('Close');await click('Submit a creation')
for(let k of ['title','maker','story'])await p.fill('[name='+k+']','Example '+k)
await p.setInputFiles('input[type=file]','4.png');await click('Add to gallery')
for(let i=0;i<4;i++)await p.locator('article .actions button:first-child').nth(i).click()
await click('Close');await check('state.votes.length===3')
await click('✓ Voted');await click('Results');await click('Read the story');await click('Visit shop');await click('Close')
await p.reload();await check('state.entry&&state.joined&&state.used&&state.books[0]&&state.votes.length===2')
await click('My journey');p.once('dialog',d=>d.accept());await click('Reset progress');await p.waitForLoadState();await p.waitForSelector('.hero')
await check('!state.joined')
console.log(width,'passed')
await p.close()
}
}finally{await browser.close()}
})()


