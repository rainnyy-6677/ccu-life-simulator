const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const path=require("node:path");
const fs=require("node:fs");
const {pathToFileURL}=require("node:url");
const root=path.resolve(__dirname,"..");
(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try {
    const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:"no-preference"});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(6000);
    // 這組案例驗證一般帳戶的實際扣款。
    await page.addInitScript(()=>addEventListener("DOMContentLoaded",()=>{drawPlayerName=()=>characterData.names[0];}));
    await page.goto(pathToFileURL(path.join(root,"index.html")).href);
    await page.evaluate(()=>localStorage.setItem(unlockKey,JSON.stringify(["END043"])));
    await page.reload();
    assert(!await page.isVisible("#notice"));
    await page.click("#gallery-button");
    assert.match(await page.textContent("#gallery-count"),/1 \/ 51/);
    await page.keyboard.press("Escape");
    await page.evaluate(()=>{
      window.generated=window.draws=0;
      const create=createGameState,draw=drawEvent;
      createGameState=()=>{generated++;return window.preview=create()};
      drawEvent=()=>{draws++;return draw()};
      find("start").click();find("start").click();
    });
    await page.waitForSelector("#opening-story .unread",{state:"attached"});
    await page.click("#skip-story");
    assert.equal(await page.locator("#opening-story .unread").count(),0);
    assert.match(await page.textContent("#opening-story"),/十八歲的這年[\s\S]*9,000 元生活費/);
    assert.equal(await page.textContent("#freshman-money"),"NT$ 9,000");
    assert(await page.evaluate(()=>{
      const {player:p,history,event,completedEvents,initialStats}=preview;
      return generated===1 && draws===0 && !state && !event && !history.length && !completedEvents &&
        p.stats.money===9000 && initialStats.money===9000 && find("freshman-avatar").getAttribute("src")===p.avatar &&
        find("freshman-name").textContent===p.name && find("freshman-department").textContent===p.department.name &&
        find("freshman-motto").textContent===p.motto.text && find("freshman-year").textContent.includes(semesterName(1));
    }));
    const dir=path.join(root,"screenshots");
    fs.mkdirSync(dir,{recursive:true});
    for(const width of [1280,768,375,320]){
      await page.setViewportSize({width,height:width>800?900:740});
      assert(await page.evaluate(()=>{
        const el=find("notice");
        return el.scrollWidth<=el.clientWidth+1 && el.offsetHeight<=innerHeight &&
          (innerWidth>400||el.scrollHeight>el.clientHeight);
      }));
      if(width===1280||width===375) {
        await page.locator("#notice").screenshot({path:path.join(dir,"opening-"+width+".png")});
        if(width===375){
          await page.evaluate(()=>find("notice").scrollTop=find("notice").scrollHeight);
          await page.locator("#notice").screenshot({path:path.join(dir,"opening-guide.png")});
        }
      }
    }
    await page.evaluate(()=>{find("opening-confirm").click();find("opening-confirm").click()});
    assert(await page.evaluate(()=>draws===0&&!state&&!find("chapter-page").hidden));
    await page.click("#chapter-continue");
    await page.waitForSelector("#choices button");
    assert(await page.evaluate(()=>generated===1&&state===preview&&draws===1&&state.seenEventIds.size===1&&
      state.history.length===0&&state.completedEvents===0&&JSON.stringify(state.player.stats)===JSON.stringify(state.initialStats)));
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.evaluate(()=>{window.prior=state;state.player.stats.money=2345;renderPlayer()});
    await page.click("#restart");
    assert.equal(await page.locator("#opening-story .unread").count(),0);
    assert.equal(await page.textContent("#freshman-money"),"NT$ 9,000");
    await page.keyboard.press("Escape");
    assert(await page.evaluate(()=>state===prior&&state.player.stats.money===2345&&draws===1));
    await page.click("#restart");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    assert(await page.evaluate(()=>state===preview&&state!==prior&&draws===2&&state.player.stats.money===9000&&generated===3));
    await page.evaluate(()=>finishGame(endingRows[0]));
    await page.click("#graduation-restart");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    assert(await page.evaluate(()=>draws===3&&state===preview&&state.player.stats.money===9000&&
      JSON.parse(localStorage.getItem(unlockKey)).includes("END043")));
    assert.deepEqual(errors,[]);
    console.log("PASS opening: gallery restore, skip, draft, double click, 4 widths, cancel, restart, graduation restart");
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
