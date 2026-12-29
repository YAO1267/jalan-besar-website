const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{
for(const width of [1912,390]){
const p=await b.newPage({viewport:{width,height:960},reducedMotion:'reduce'})
p.setDefaultTimeout(7000)
await p.goto('http://localhost:8000/?v=layout2')
await p.click('nav button')
await p.waitForSelector('.shopPin')
for(let mode of ['3D','2D']){
const [a,m]=await Promise.all(['.explore > aside','.explore > .terrain'].map(s=>p.locator(s).boundingBox()))
console.log(width,mode,a,m)
assert(width>800?m.x>=a.x+a.width-1&&m.width>width/2:m.y+m.height<=a.y+1)
if(mode==='3D'){await p.click('.mapSwitch');await p.waitForSelector('.pin')}
}
await p.close()
}}finally{await b.close()}})()
