const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'})
try{for(let width of [375,1440]){
const p=await b.newPage({viewport:{width,height:940},deviceScaleFactor:.5})
p.setDefaultTimeout(3500)
p.on('pageerror',console.error)
for(let q of [1,2,3,4]){
await p.goto('http://localhost:8000/?season=0'+q+'#results')
await p.waitForSelector('.awardFeature')
assert.equal(await p.locator('.awardFeature').count(),2)
assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
if(q===3)await p.screenshot({path:'winner'+width+'.png'})
if(q<3){
await p.click('.awardFeature button')
assert.equal(await p.locator('dialog .awardMark').count(),1)
await p.keyboard.press('Escape')
await p.click('.tabs button:nth-child(2)')
assert.equal(await p.locator('.gallery .awardMark').count(),1)
}else{
await p.locator('.awardFeature a').first().click()
await p.waitForSelector('.gallery .awardMark')
}
}
console.log(width,'passed')
}}finally{await b.close()}})()
