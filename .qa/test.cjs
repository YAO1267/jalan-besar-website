const {chromium}=require('playwright-core');
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'})
try{
const p=await browser.newPage()
p.on('pageerror',e=>console.log(e.message))
await p.goto('file:///F:/proid/BesarTrails/dist/index.html')
await p.evaluate(()=>document.fonts.ready)
for(const width of [1366,390,768,320]){
await p.setViewportSize({width,height:850})
for(let i of [5,0,1,2,3,4]){
await p.evaluate(n=>go(n),i)
if(await p.evaluate(()=>document.body.scrollWidth>innerWidth))console.log('overflow',width,i)
if(width===1366||width===390)await p.screenshot({path:width+'-'+i+'.jpg'})
}}
}finally{await browser.close()}
})()
