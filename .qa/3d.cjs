const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader']})
try{for(let width of [1366,390]){
const p=await b.newPage({viewport:{width,height:850},deviceScaleFactor:.55,reducedMotion:'reduce'})
p.on('console',m=>console.log(m.text().slice(0,200)));p.on('pageerror',e=>console.log(e.message))
await p.goto('file:///F:/proid/BesarTrails/dist/index.html')
await p.click("nav button");await p.waitForFunction(()=>!!stage,null,{timeout:8000})
const snap=async i=>{await p.waitForTimeout(230);await p.screenshot({path:'v'+width+i+'.png'})}
await snap('home')
for(let i=0;i<5;i++){await p.click('[data-stop="'+i+'"] button');await snap(i)}
await p.click('#modes button:last-child');await p.click('#tools button');await p.getByText('Plan a trail').click()
await p.click('dialog .primary');await p.waitForFunction(()=>!!stage)
await snap('route')
await p.getByText('Start guided tour').click()
await p.click('[aria-label="Next stop"]');await p.click('#tour button:last-child')
await p.click('.mapSwitch');await p.waitForSelector('.pin');console.log(width,'passed');await p.close()
}}finally{await b.close()}})()

