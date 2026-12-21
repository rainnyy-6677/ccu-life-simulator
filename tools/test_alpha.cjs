const {chromium}=require("playwright");
const http=require("node:http");
const fs=require("node:fs");
const path=require("node:path");
const {promisify}=require("node:util");
const {execFile}=require("node:child_process");
const assert=require("node:assert/strict");
process.chdir(path.resolve(__dirname,".."));
const config=require("../vercel.json");
const headers=Object.fromEntries(config.headers[0].headers.map(h=>[h.key,h.value]));
const types={html:"text/html",css:"text/css",js:"text/javascript",svg:"image/svg+xml",png:"image/png",ttf:"font/ttf"};
const allowed=new Set(fs.readdirSync("dist",{recursive:true}).filter(f=>fs.statSync(path.join("dist",f)).isFile()).map(f=>f.split(path.sep).join("/")));
const server=http.createServer((req,res)=>{
  const file=req.url==="/"?"index.html":req.url.slice(1);
  if(!allowed.has(file)){res.writeHead(404);res.end();return;}
  res.writeHead(200,{...headers,"Content-Type":types[file.split(".").pop()]||"text/plain"});
  fs.createReadStream(path.join("dist",file)).pipe(res);
});
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const url="http://127.0.0.1:"+server.address().port+"/";
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try{
    const page=await browser.newPage();
    const errors=[];
    page.on("pageerror",err=>errors.push(err.message));
    const main=await page.goto(url);
    assert.match(main.headers()["x-robots-tag"],/noindex/);
    assert.match(await page.getAttribute('meta[name=robots]','content'),/noindex/);
    const result=await page.evaluate(async files=>{
      for (const file of files){
        if (/\.(svg|png)$/.test(file)) {
          const img=new Image();img.src=file;await img.decode();
        } else if(!(await fetch(file)).ok) throw Error(file);
      }
      for(const font of document.fonts) await font.load();
      return [campusEvents.length,basicEvents.length,absEvents.length,endingCatalog.size,
        characterData.avatars.length,document.fonts.size];
    },[...allowed]);
    assert.deepEqual(result.slice(0,5),[55,38,23,51,60]);
    assert(result[5]>0);
    for(const privateFile of ["data/endings_v3.json","tools/import_events.py","archive/events.legacy.js","screenshots/reactions.csv",".env",".git/config","vercel.json"]){
      assert.equal((await fetch(url+privateFile)).status,404,privateFile);
    }
    assert.deepEqual(errors,[]);
    console.log("PASS local HTTP, noindex, private paths, files",allowed.size,result);
    const run=await promisify(execFile)(process.execPath,["tools/test_home.cjs"],{env:{...process.env,ALPHA_TEST_URL:url}});
    console.log(run.stdout.split("\n").slice(-4).join("\n"));
  }finally{await browser.close();}
})().catch(e=>{console.error(e.stderr||e);process.exitCode=1;}).finally(()=>server.close());
