// Run after build_alpha.cjs. No live Supabase or production credentials.
const assert=require("node:assert/strict");
const fs=require("node:fs"),http=require("node:http");
const {chromium}=require("playwright");
const {PGlite}=require("@electric-sql/pglite");
const handler=require("../api/feedback");
const {randomUUID}=require("node:crypto");
process.chdir(require("node:path").resolve(__dirname,".."));
const db=new PGlite();
const admin=randomUUID();
const base="https://test.supabase.co";
const publishableKey="sb_publishable_"+randomUUID(),secretKey="sb_secret_"+randomUUID();
const adminToken="test.admin.signature",otherToken="test.other.signature";
Object.assign(process.env,{SUPABASE_URL:base,SUPABASE_SECRET_KEY:secretKey,
  SUPABASE_PUBLISHABLE_KEY:publishableKey,FEEDBACK_ADMIN_IDS:admin,FEEDBACK_RATE_SECRET:randomUUID(),VERCEL:"0"});
const original=global.fetch;
let down=false;
const server=http.createServer(async(req,res)=>{
  if(req.url!=="/api/feedback"){
    if(!/^\/[\w./-]+$/.test(req.url)||req.url.includes("..")||!fs.existsSync("dist"+req.url))return res.writeHead(404).end();
    res.setHeader("Content-Type",({svg:"image/svg+xml",png:"image/png",html:"text/html",css:"text/css",js:"text/javascript"})[req.url.split(".").pop()]||"application/octet-stream");
    return fs.createReadStream("dist"+req.url).pipe(res);
  }
  let raw="";
  for await(const chunk of req)raw+=chunk;
  req.body=JSON.parse(raw);
  res.status=n=>{res.statusCode=n;return res;};
  res.json=data=>res.end(JSON.stringify(data));
  await handler(req,res);
});
(async()=>{
  await db.exec("create role anon;create role authenticated;create role service_role bypassrls;");
  await db.exec(fs.readFileSync("server/feedback.sql","utf8"));
  for(const role of ["anon","authenticated"]){
    await db.exec("set role "+role);
    await assert.rejects(db.query("select public.feedback_store('list','{}')"),/permission denied/);
    await assert.rejects(db.query("select * from feedback_private.letters"),/permission denied/);
    await db.exec("reset role");
  }
  await db.exec("set role service_role");
  let rpcCalls=0;
  global.fetch=async(url,options)=>{
    const headers=new Headers(options.headers);
    assert.equal(options.redirect,"error");
    if(url===base+"/auth/v1/user"){
      assert.equal(headers.get("apikey"),publishableKey);
      const auth=headers.get("authorization");
      if(auth==="Bearer "+adminToken)return Response.json({id:admin});
      if(auth==="Bearer "+otherToken)return Response.json({id:randomUUID()});
      return new Response(null,{status:401});
    }
    assert.equal(url,base+"/rest/v1/rpc/feedback_store");
    assert.equal(headers.get("apikey"),secretKey);
    assert(!headers.has("authorization"));
    rpcCalls++;
    if(down)return new Response(null,{status:500});
    const {op,p}=JSON.parse(options.body);
    const {rows}=await db.query("select public.feedback_store($1,$2) as result",[op,JSON.stringify(p)]);
    return Response.json(rows[0].result);
  };
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  const site="http://127.0.0.1:"+server.address().port;
  const post=(data,token)=>original(site+"/api/feedback",{method:"POST",headers:{"Content-Type":"application/json",
    ...(token?{Authorization:"Bearer "+token}:{})},body:JSON.stringify(data)});
  assert.deepEqual(await (await post({op:"config"})).json(),{url:base,publishableKey});
  for(const [name,value] of [["SUPABASE_PUBLISHABLE_KEY",secretKey],["SUPABASE_SECRET_KEY",publishableKey],
      ["SUPABASE_SECRET_KEY",""],["SUPABASE_PUBLISHABLE_KEY",""],["SUPABASE_URL","http://test.supabase.co"]]){
    const saved=process.env[name];
    process.env[name]=value;
    const response=await post({op:"config"});
    assert.equal(response.status,503);
    assert(!((await response.text()).includes(secretKey)));
    process.env[name]=saved;
  }
  for(const op of ["list","status","delete"]){
    assert.equal((await post({op})).status,401);
    for(const invalid of [publishableKey,secretKey,"expired.user.token","bad"])
      assert.equal((await post({op},invalid)).status,401);
    assert.equal((await post({op},otherToken)).status,403);
  }
  assert.equal(rpcCalls,0);
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try{
    const page=await browser.newPage({hasTouch:true,reducedMotion:"reduce"});
    page.setDefaultTimeout(5000);
    await page.goto(site+"/index.html");
    for(const id of ["start","opening-confirm","chapter-continue"])await page.click("#"+id);
    await page.waitForSelector("#choices button");
    const stats=await page.evaluate(()=>{
      state.early=true;
      state.player.stats.energy=0;
      renderGraduation(endingCatalog.get("END001"));
      return state.player.stats;
    });
    await page.locator("#ending-art img").evaluate(img=>img.decode());
    const send=page.locator("#letter button"),box=page.locator("#letter textarea");
    const panel=page.locator("#letter-window"),open=page.locator("#letter-open");
    assert(await panel.isHidden());
    const inBounds=async()=>{
      const b=await panel.boundingBox(),v=page.viewportSize();
      assert(b.x>=0&&b.y>=0&&b.x+b.width<=v.width+1&&b.y+b.height<=v.height+1,JSON.stringify(b));
    };
    for(const width of [1280,320,390]){
      await page.setViewportSize({width,height:width===1280?820:width===320?480:844});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(width!==320)await page.screenshot({path:"screenshots/letter-closed-"+width+".png"});
      await open.click();
      await page.locator("#letter-title").blur();
      await inBounds();
      if(width!==320)await page.screenshot({path:"screenshots/letter-open-"+width+".png"});
      await page.locator("#letter-title").press("Escape");
      assert(await open.evaluate(e=>e===document.activeElement));
    }
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.evaluate(()=>animateEntry(graduation,"semester-enter"));
    await page.evaluate(()=>Promise.all(graduation.getAnimations().map(a=>a.finished)));
    await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));
    await open.click();
    await panel.evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
    await inBounds();
    await page.keyboard.press("Escape");
    await panel.waitFor({state:"hidden"});
    await page.evaluate(()=>scrollTo(0,0));
    await page.emulateMedia({reducedMotion:"reduce"});
    await open.tap();
    const cdp=await page.context().newCDPSession(page);
    const bar=page.locator("#letter-title");
    const b=await bar.boundingBox();
    for(const [type,points] of [["touchStart",[{x:b.x+15,y:b.y+10}]],["touchMove",[{x:1,y:1}]],["touchEnd",[]]])
      await cdp.send("Input.dispatchTouchEvent",{type,touchPoints:points});
    await page.waitForFunction(()=>document.getElementById("letter-window").offsetTop<20);
    await inBounds();
    await page.setViewportSize({width:1280,height:820});
    await bar.focus();
    await page.keyboard.press("ArrowRight");
    assert((await panel.boundingBox()).x>15);
    await bar.hover();
    await page.mouse.down();
    await page.mouse.move(1279,819,{steps:5});
    await page.mouse.up();
    await inBounds();
    assert((await panel.boundingBox()).x>800);
    await box.fill("草稿");
    await page.selectOption("#letter select","許願池");
    for(const label of ["最小化","關閉意見箱"]){
      await page.getByRole("button",{name:label,exact:true}).click();
      await open.click();
      assert.equal(await box.inputValue(),"草稿");
      assert.equal(await page.locator("#letter select").inputValue(),"許願池");
    }
    for(const value of ["   ","字".repeat(501)]){
      await box.fill(value);assert(await send.isDisabled());
    }
    await box.fill("字".repeat(500));assert(await send.isEnabled());
    const message="=1+2 <img src=x onerror=alert(1)>";
    await box.fill(message);
    await page.selectOption("#letter select","問題回報");
    await page.route("**/api/feedback",route=>route.abort(),{times:1});
    await send.click();
    await page.getByText(/無法確認送達/).waitFor();
    assert.equal(await box.inputValue(),message);
    down=true;
    const failed=page.waitForResponse("**/api/feedback");
    await send.click();assert.equal((await failed).status(),503);
    await send.waitFor();
    assert.equal(await box.inputValue(),message);
    down=false;
    const sent=page.waitForRequest("**/api/feedback");
    await send.click();
    const letter=(await sent).postDataJSON();
    await page.getByText(/謝謝你為我們/).waitFor();
    assert(await send.isDisabled());
    for(const bad of [{message:" "},{message:"字".repeat(501)},{ending:"fake"},{semester:9},{name:"x"},{stats:{...stats,energy:-1}}])
      assert.equal((await post({...letter,...bad})).status,400);
    assert.equal((await post(letter)).status,201);
    assert.equal((await post({...letter,id:randomUUID()})).status,409);
    const data=await (await post({op:"list"},adminToken)).json();
    assert.equal(data.total,1);assert.equal(data.unread,1);
    assert.deepEqual(data.items[0].stats,stats);
    assert.equal(data.items[0].message,message);
    assert.equal(data.items[0].ending,"END001");
    assert.equal(data.items[0].semester,1);
    assert.equal(data.items[0].version,letter.version);
    for(const query of [{category:"其他"},{ending:"END002"},{to:"2000-01-01"},{from:"2099-01-01"}])
      assert.equal((await (await post({op:"list",...query},adminToken)).json()).items.length,0);
    await page.keyboard.press("Escape");
    await page.click("#graduation-restart");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    await page.waitForFunction(()=>document.getElementById("letter").round===null);
    assert(await open.isHidden()&&await panel.isHidden());
    assert.equal(await box.inputValue(),"");
    await page.route(base+"/auth/v1/token**",async r=>{
      if(r.request().method()==="OPTIONS")return r.fulfill({status:204,headers:{
        "Access-Control-Allow-Origin":site,"Access-Control-Allow-Headers":"apikey,content-type","Access-Control-Allow-Methods":"POST"}});
      const headers=r.request().headers();
      assert.equal(headers.apikey,publishableKey);
      assert(!headers.authorization);
      await r.fulfill({json:{access_token:adminToken}});
    });
    await page.goto(site+"/inbox.html");
    await page.fill("[type=email]","test@example.invalid");await page.fill("[type=password]","test");
    await page.click("#login button");
    await page.waitForSelector("article");
    assert.equal(await page.locator("article img").count(),0);
    for(const status of ["已讀","待處理","已處理","未讀"]){
      await page.selectOption("article select",status);
      await page.click("article button:first-of-type");
      await page.locator("article strong").filter({hasText:status}).waitFor();
    }
    const download=page.waitForEvent("download");
    await page.click("#export");
    assert(fs.readFileSync(await (await download).path(),"utf8").includes("'=1+2"));
    page.once("dialog",d=>d.accept());
    await page.click("article button:last-of-type");
    await page.getByText("全部 0 則").waitFor();
    for(let i=0;i<4;i++)assert.equal((await post({...letter,id:randomUUID(),message:"test"+i})).status,i===3?429:201);
    console.log("PASS publishable, secret, Auth JWT, RPC, roles, validation, duplicate, throttling, desktop/mobile, offline, DB failure, restart, admin, filters, status, XSS, CSV, delete");
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{
  global.fetch=original;server.close();await db.close();
});
