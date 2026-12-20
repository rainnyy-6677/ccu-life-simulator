const {chromium}=require('playwright');
const fs=require('fs'), {resolve}=require('path'), {pathToFileURL}=require('url');
process.chdir(resolve(__dirname,'../screenshots'));
(async()=>{
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});
 try{
 const page=await browser.newPage({viewport:{width:1260,height:850}});
 await page.goto(pathToFileURL(resolve('reactions.html')).href);
 const rows=await page.evaluate(async()=>{
   await Promise.all([...document.images].map(i=>i.decode()));
   return generatedBasicEvents.flatMap(e=>e.choices.map(c=>{
     const {image,caption,alt}=basicReactions[e.id][c.id];
     return [e.id,e.question,c.id,c.label,caption,image,alt];
   }));
 });
 if(rows.length!==152 || await page.locator('article').count()!==152) throw Error('Incomplete preview');
 const table=[['事件 ID','問題','選項 ID','選項原文','吐槽文案','圖片路徑','圖片描述'],...rows];
 fs.writeFileSync('reactions.csv','\ufeff'+table.map(row=>row.map(s=>'"'+s.replaceAll('"','""')+'"').join(',')).join('\r\n'));
 await page.pdf({path:'reactions.pdf',format:'A4',printBackground:true,margin:{top:'10mm',bottom:'10mm',left:'9mm',right:'9mm'}});
 await page.addStyleTag({content:'header,nav,b,p{display:none} main{display:grid;grid-template-columns:1fr 1fr;gap:10px 20px} h2{font-size:15px;margin:4px 0} .grid{gap:3px} article{border-width:1px}'});
 await page.screenshot({path:'reactions.png',fullPage:true});
 console.log('Preview & CSV',rows.length);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
