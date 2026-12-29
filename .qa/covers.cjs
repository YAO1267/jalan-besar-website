const fs=require('fs'),{chromium}=require('playwright-core'),assert=require('assert')
;(async()=>{
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'})
try{
if(process.argv.includes('--encode')){
const p=await b.newPage()
for(const [name,id] of Object.entries({sounds:'024e29a3-ee8c-4c6b-a525-7d9904b4b536',patterns:'d8163e3d-5af9-474d-9b48-30988b6f5d66',gifts:'7cfe5ec9-4081-4347-a58e-af806d378902'})){
const src=fs.readFileSync('C:/Users/User/.codex/generated_images/01a2bd1e-0d55-7f90-a709-51b75c7449fe/exec-'+id+'.png')
const data=await p.evaluate(async url=>{const img=new Image();img.src=url;await img.decode();const c=document.createElement('canvas');c.width=img.width;c.height=img.height;c.getContext('2d').drawImage(img,0,0);return c.toDataURL('image/webp',.9).split(',')[1]},'data:image/png;base64,'+src.toString('base64'))
fs.writeFileSync('../assets/cover-'+name+'.webp',Buffer.from(data,'base64'))
}
return}
for(const [width,height] of [[390,844],[1440,810],[820,1180]]){
const p=await b.newPage({viewport:{width,height},deviceScaleFactor:.36})
for(const q of [1,2,3,4]){
await p.goto('http://localhost:8000/?season=0'+q)
await p.evaluate(()=>document.fonts.ready)
const img=await p.locator('.mural').evaluate(async e=>{await e.decode();return e.src})
assert(img.endsWith(['','edition','cover-sounds','cover-patterns','cover-gifts'][q]+'.webp'))
if(q>1)await p.screenshot({path:'art'+width+q+'.png'})
}
}
}finally{await b.close()}})()
