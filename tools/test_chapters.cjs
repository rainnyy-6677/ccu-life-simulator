const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const path=require("node:path");
const fs=require("node:fs");
const {pathToFileURL}=require("node:url");
const root=path.resolve(__dirname,"..");
(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try {
    const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:"reduce"});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(7000);
    await page.goto(pathToFileURL(path.join(root,"dist/index.html")).href);
    const shot=async(selector,id)=>{
      fs.mkdirSync(path.join(root,"screenshots"),{recursive:true});
      await page.locator(selector).screenshot({path:path.join(root,"screenshots",id+".png"),animations:"disabled"});
    };
    // 在獨立頁面比對同一組亂數、同一串選擇，有無轉場時的遊戲軌跡。
    const reference=await browser.newPage({reducedMotion:"reduce"});
    await reference.goto(page.url());
    const seed=()=>{
      let n=1221;
      Math.random=()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296);
    };
    await reference.evaluate(seed);
    const expected=await reference.evaluate(()=>{
      const ids=[];
      startGame();
      while(!state.finished && ids.length<24){
        const stats=state.player.stats;
        const scores=state.event.choices.map(c=>Math.min(...c.outcomes.map(o=>{
          if(o.directEnding)return -1000;
          const v=k=>stats[k]+(o.effects[k]??0);
          return Math.min(v("energy"),v("social"),100-v("stress"),v("money")/150);
        })));
        const i=scores.indexOf(Math.max(...scores));
        ids.push(i);chooseOption(state.event.choices[i]);advanceGame();
      }
      return {ids,history:state.history,player:state.player,ending:graduation.dataset.ending};
    });
    await reference.close();
    assert.equal(expected.ids.length,24);
    assert(await page.evaluate(()=>{
      const values={energy:10,stress:95,money:20,academics:15,social:10};
      const notes=chapterNotes(values,4,[]);
      return notes.length===2 && notes[0].includes("生活費") && notes[1].includes("樓梯");
    }));
    await page.evaluate(seed);
    await page.click("#start");
    await page.click("#opening-confirm");
    const chaptersSeen=[];
    const copy=await page.evaluate(()=>chapters);
    assert.equal(new Set(copy.map(c=>c.story)).size,8);
    assert.equal(new Set(copy.map(c=>c.quote)).size,8);
    const sheet=fs.readFileSync(path.join(root,"reports/story-quotes.csv"),"utf8");
    for(const [i,c] of copy.entries()){
      const term=["大一上","大一下","大二上","大二下","大三上","大三下","大四上","大四下"][i];
      for(const text of [c.story,c.quote])assert(sheet.includes('"'+term+'｜'+c.title+'","'+text+'"'));
    }
    for(let step=0;step<24;step++){
      if(step%3===0){
        const n=1+step/3;
        if(n===2)await page.setViewportSize({width:375,height:812});
        if(n===3)await page.setViewportSize({width:1280,height:900});
        const info=await page.evaluate(()=>[find("notice").open,find("chapter-number").textContent,
          find("chapter-progress").value,find("chapter-copy").children.length,
          state?.history.length??0,state?.seenEventIds.size??0,find("notice").scrollWidth<=find("notice").clientWidth+1]);
        assert.deepEqual(info.slice(0,3),[true,"CHAPTER 0"+n,n]);
        assert.equal(info[3],2);
        assert.deepEqual(await page.locator("#chapter-copy p").allTextContents(),[copy[n-1].story,copy[n-1].quote]);
        assert(await page.locator("#chapter-copy p").last().evaluate(el=>{
          const css=getComputedStyle(el);
          return css.borderLeftWidth==="4px" && css.color==="rgb(49, 92, 71)";
        }));
        assert.deepEqual(info.slice(4),[step,step,true]);
        chaptersSeen.push(n);
        if(n<=2)await shot("#notice","chapter-"+n);
        await page.evaluate(()=>{find("chapter-continue").click();find("chapter-continue").click()});
      }
      assert(await page.evaluate(step=>!find("notice").open&&state.history.length===step&&state.seenEventIds.size===step+1&&
        find("semester-title").textContent===chapterTitle(state.semester),step));
      await page.locator("#choices button").nth(expected.ids[step]).click();
      if(!await page.evaluate(()=>state.finished))await page.click("#next");
    }
    assert.deepEqual(await page.evaluate(()=>({history:state.history,player:state.player,ending:graduation.dataset.ending})),
      {history:expected.history,player:expected.player,ending:expected.ending});
    assert.equal(await page.locator("#history-list details").count(),8);
    assert.equal(await page.locator("#history-list li").count(),24);
    assert.deepEqual(await page.locator("#history-list strong").allTextContents(),expected.history.map(e=>e.choice));
    assert(await page.evaluate(()=>turningPoint(state.history)!=="" &&
      find("epilogue-copy").textContent.includes(turningPoint(state.history))));
    await shot("#graduation","epilogue-full");
    await page.click("#read-book");
    await shot(".memories","life-book");
    await page.click("#book-gallery");
    assert.equal(await page.locator("#gallery-list li").count(),51);
    await page.keyboard.press("Escape");
    await page.emulateMedia({reducedMotion:"no-preference"});
    await page.click("#graduation-restart");
    await page.click("#opening-confirm");
    await page.click("#chapter-skip");
    assert.equal(await page.locator("#chapter-copy .unread").count(),0);
    await page.click("#chapter-continue");
    await page.waitForSelector("#choices button:enabled");
    await page.evaluate(()=>{
      const e=campusEvents.find(e=>e.id==="CAM010");
      showEvent(e);chooseOption(e.choices.find(c=>c.id==="B"));
    });
    assert.deepEqual(await page.evaluate(()=>[state.early,completedChapters(state),find("history-list").children.length,
      find("review-status").textContent,find("notice").open,graduation.open]),[true,0,1,"退學（提前結局）",false,true]);
    await page.setViewportSize({width:320,height:800});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const early=await page.locator("#epilogue-copy p").allTextContents();
    assert(early[1].includes("只做了一次選擇")&&early[2].includes("大一上退學"));
    assert.doesNotMatch(early.join(""),/八個學期|四年|順利畢業|大四下/);
    await shot("#graduation","epilogue-early");
    await page.reload();
    assert(!await page.isVisible("#notice"));
    await page.click("#gallery-button");
    assert(await page.evaluate(()=>unlocked.has("CAM010-B")));
    assert.deepEqual(errors,[]);
    console.log("PASS",chaptersSeen,expected.ending,"identical history, stats, player, ending; book, early exit, gallery");
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
