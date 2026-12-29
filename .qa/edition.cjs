const {chromium}=require('playwright-core')
;(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});try{
for(let width of [1440,390,768,1024,320]){
const p=await b.newPage({viewport:{width,height:850},deviceScaleFactor:.45})
p.on('pageerror',e=>console.log(e.message))
await p.goto('file:///F:/proid/BesarTrails/dist/index.html')
await p.evaluate(()=>document.fonts.ready)
let snap=async i=>{await p.waitForTimeout(260);if(width===1440||width===390)await p.screenshot({path:'ed'+width+i+'.png'})}
await snap('home')
await p.mouse.wheel(0,400);await snap('dock')
await p.evaluate(()=>jumpTo(0));await p.waitForTimeout(900);await snap('street')
console.log(width,await p.evaluate(()=>[document.body.scrollWidth,scrollY,document.querySelector('.directory [aria-current]')?.innerText,getComputedStyle(document.querySelector('header')).position]))
await p.mouse.wheel(0,630);await snap('details')
await p.close()
}}finally{await b.close()}})()
