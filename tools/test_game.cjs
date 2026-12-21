// 只在隔離瀏覽器內注入測試事件，測試後關閉暫存使用者資料。
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const fs = require("node:fs");
const root = path.resolve(__dirname, "..");
const source = file => fs.readFileSync(path.join(root, file), "utf8");

async function test() {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "msedge" });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(4000);
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("requestfailed", r => errors.push(r.url()));
    // 這組案例驗證一般帳戶的實際扣款。
    await page.addInitScript(()=>addEventListener("DOMContentLoaded",()=>{drawPlayerName=()=>characterData.names[0];}));
    await page.goto(pathToFileURL(path.join(root, "index.html")).href);
    await page.click("#gallery-button");
    assert.equal(await page.locator("#gallery-list li").count(), 51);
    assert.equal(await page.locator("#gallery-list .locked-mark").first().textContent(), "？");
    await page.click("#gallery button");
    await page.evaluate(() => {
      function check(condition, msg) { if (!condition) throw Error(msg); }
      const stats = {energy:50, academics:50, social:50, stress:50, money:5000};
      const first = a => a[0], last = a => a.at(-1);
      const resolve = (changes, options = {}, pick = first, roll = () => false) =>
        resolveEnding({...stats, ...changes}, options, pick, roll);
      check(resolve({}, {graduation:true}).ending_id === "END043", "normal");
      const limits={academics:[24,86],energy:[18,84],social:[17,88],stress:[18,87]};
      for (const [label, key] of Object.entries(statKeys)) {
        if (key !== "stress" && key !== "academics") {
          for (const value of [0, -1]) check(resolve({[key]:value}).stat === label, key);
        }
        if (key === "money") continue;
        const [lo,hi]=limits[key];
        for (const v of [1,lo,lo+1,hi-1,hi,100]) {
          check(Boolean(graduationPool({...stats,[key]:v}).length) === (v<=lo || v>=hi), key + v);
        }
      }
      for (let v=80; v<=100; v++) {
        const ids = graduationPool({...stats, academics:v},()=>0).map(r => r.ending_id);
        check(ids.includes("END015") === (v>=90), "NTU");
        check(ids.includes("END016") === (v>=98), "MIT");
        check(!graduationPool({...stats,academics:v},()=>mitChance).some(r=>r.ending_id==="END016"),"MIT gate");
      }
      const direct = eventCatalog.find(e => e.id==="FOD001").choices[1].outcomes[0].directEnding;
      check(resolve({energy:0}, {direct}, first).stat === "體力", "zero first");
      check(resolve({energy:0}, {direct}, last) === direct, "event first");
      const forbidden = () => { throw Error("畢業前不得抽驚喜"); };
      check(resolve({academics:0}, {}, first, forbidden) === null, "academic recovery");
      check(resolve({academics:0}, {direct}, first, forbidden) === direct, "direct at zero academics");
      check(resolve({academics:0, social:0}, {}, first, forbidden).stat === "社交", "social still ends");
      for (const academics of [0,20,90,100]) {
        const row = resolve({academics}, {graduation:true});
        check(row.stat === "學業" && row.source_range === (academics<=20 ? "0-20%" : "80-100%"), "academic graduation");
      }
      for (const stress of [0,99]) {
        check(resolve({stress}, {}, first, forbidden) === null, "stress continues");
        check(resolve({stress}, {graduation:true}).source_range ===
          (stress === 0 ? "0-20%" : "80-100%"), "graduation stress");
      }
      for (const stress of [100,101]) {
        const pool = resolve({stress}, {}, rows=>rows, forbidden);
        check(pool.map(r=>r.ending_id).join() === "END030,END031,END036,END037","stress pool");
      }
      check(resolve({stress:100},{direct},first,forbidden).stat==="壓力","stress first");
      check(resolve({stress:100},{direct},last,forbidden)===direct,"direct first");
      check(resolve({stress:0,money:0}).stat==="金錢","zero stress cannot mask money");
      check(resolve({energy:0}, {direct}, first, forbidden).stat==="體力","priority");
      check(resolve({}, {direct}, first, forbidden)===direct, "direct");
      check(resolve({}, {}, first, forbidden)===null, "no surprise per event");
      check(resolve({}, {graduation:true}, first, ()=>true).category==="驚喜結局","surprise");
      check(resolve({energy:10}, {graduation:true}, last, ()=>true).ending_id==="END045","extreme surprise");
      check(resolve({energy:15,social:90},{graduation:true},first).stat==="體力" &&
        resolve({energy:15,social:90},{graduation:true},last).stat==="社交","multiple");
      let hits=0;
      for(let i=0;i<10000;i++) {
        const ending = resolve({}, {graduation:true}, first, ()=>rollSurprise(()=>i/10000));
        if (ending.category==="驚喜結局") hits++;
      }
      check(hits===500,"5%");
      for(const event of eventCatalog) for(const choice of event.choices) {
        if (choice.outcomes.length < 2) continue;
        const counts = {};
        for (let i=0;i<10000;i++) {
          const id = drawOutcome(choice, ()=>(i+0.5)/10000).id;
          counts[id]=(counts[id]||0)+1;
        }
        for(const r of choice.outcomes) check(counts[r.id]===100*r.probability, event.id);
      }
    });
    // 在獨立分頁以正式選項測試壓力上下限，避免影響後面的圖鑑數量。
    const stressPage = await browser.newPage();
    await stressPage.goto(pathToFileURL(path.join(root, "index.html")).href);
    // 限定下一題為 ACA001，透過遊戲原本的抽題、按鈕與結算流程連續作答。
    await stressPage.evaluate(()=>{
      startGame();
      state.player.stats.academics=5;
      state.seenEventIds=new Set(campusEvents.map(e=>e.id).filter(id=>id!=="ACA001"));
      state.remainingPools=[campusEvents,basicEvents];
      showEvent(campusEvents.find(e=>e.id==="TRA005"));
    });
    const answerB = async () => {
      const index=await stressPage.evaluate(()=>state.event.choices.findIndex(c=>c.id==="B"));
      assert.ok(index>=0);
      await stressPage.locator("#choices button").nth(index).click();
      return stressPage.evaluate(()=>[state.event?.id,state.player.stats.academics,state.finished,state.history.length]);
    };
    assert.deepEqual(await answerB(),["TRA005",0,false,1]);
    await stressPage.click("#next");
    assert.deepEqual(await answerB(),["ACA001",10,false,2]);
    await stressPage.evaluate(()=>{
      startGame();
      state.player.stats.academics=99;
      showEvent(campusEvents.find(e=>e.id==="ACA001"));
    });
    assert.deepEqual(await answerB(),["ACA001",100,false,1]);
    console.log("PASS academics 5 -> 0 -> 10, 99 -> 100");
    for (const [before, eventId, choiceId, expected] of [
      [5,"ACA001","D",0], [69,"DOR001","A",99],
      [70,"DOR001","A",100], [99,"DOR001","A",100]
    ]) {
      const index = await stressPage.evaluate(([before,id,cid])=>{
        startGame();
        state.player.stats.stress=before;
        showEvent(campusEvents.find(e=>e.id===id));
        return state.event.choices.findIndex(c=>c.id===cid);
      },[before,eventId,choiceId]);
      assert.ok(index>=0);
      await stressPage.locator("#choices button").nth(index).click();
      const result = await stressPage.evaluate(()=>[
        state.player.stats.stress,state.history[0].changes.stress,state.finished,
        Boolean(state.early),graduation.dataset.ending
      ]);
      assert.deepEqual(result.slice(0,4),[expected,expected-before,expected===100,expected===100]);
      if (expected===100) assert.match(result[4],/^END0(30|31|36|37)$/);
      else {
        await stressPage.click("#next");
        assert.equal(await stressPage.evaluate(()=>!state.finished && !state.answered),true);
      }
      console.log(eventId,choiceId,before,"=>",result);
    }
    await stressPage.close();
    await page.route("**/events.generated.js", route => route.fulfill({
      contentType: "application/javascript",
      body: source("events.generated.js") + '\ngeneratedEvents.splice(0,generatedEvents.length,eventCatalog.find(e=>e.id==="FOD001"));'
    }));
    await page.route("**/endings.js", route => route.fulfill({
      contentType: "application/javascript",
      body: source("endings.js") +
        "\nlet rolls=0; rollSurprise=()=>{rolls++;return false;};"
    }));
    await page.reload();
    await page.click("#start");
    assert.equal(await page.textContent("#notice-text"), "內容僅供娛樂，許多訊息請勿當真");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    await page.waitForSelector("#choices button");
    await page.evaluate(() => { state.remainingPools=[]; showEvent(campusEvents[0]); });
    assert.equal(await page.locator("#choices button").last().isDisabled(), false);
    await page.evaluate(() => {
      Math.random=()=>0.5;
      Object.assign(state.player.stats,{stress:50,social:50,money:5000});
      chooseOption(state.event.choices[1]);
    });
    assert.deepEqual(await page.evaluate(()=>[state.finished,state.history[0].outcomeId,state.player.stats.money,
      state.player.stats.social,state.player.stats.stress,rolls]),[false,"B2",4800,40,55,0]);
    await page.evaluate(()=>{
      for(let i=0;i<24 && !state.finished;i++) {
        advanceGame();
        if (!state.finished) {
          Object.assign(state.player.stats, {energy:50, social:50, stress:50});
          chooseOption(state.event.choices[0]);
        }
      }
    });
    assert.equal(await page.evaluate(()=>state.finished && state.semester===8 && rolls===1),true);
    await page.evaluate(()=>{startGame();showEvent(campusEvents[0]);Math.random=()=>0.1;state.player.stats.stress=50;chooseOption(state.event.choices[1]);});
    assert.equal(await page.getAttribute("#graduation","data-ending"),"FOD001-B1");
    // Finish decoding the outgoing portrait before replacing it in the next run.
    await page.locator("#review-avatar").evaluate(img=>img.decode());
    await page.evaluate(()=>{startGame();showEvent(campusEvents[0]);state.player.stats.social=5;chooseOption(state.event.choices[0]);});
    assert.equal(await page.evaluate(()=>state.finished && state.early && state.player.stats.social===0 && rolls===1),true);
    const id = await page.getAttribute("#graduation","data-ending");
    await page.locator("#review-avatar").evaluate(img=>img.decode());
    await page.reload();
    await page.click("#gallery-button");
    assert.equal(await page.evaluate(id=>unlocked.has(id),id),true);
    assert.equal(await page.locator("#gallery-list .known").count(),3);
    await page.click("#gallery button");
    for (const key of ["SPE001-C", "CAM003-A", "CAM010-B"]) {
      const expected = await page.evaluate(key => {
        startGame();
        const [id, cid] = key.split("-");
        showEvent(eventCatalog.find(e => e.id === id));
        const choice = state.event.choices.find(c => c.id === cid);
        document.querySelectorAll("#choices button")[state.event.choices.indexOf(choice)].click();
        return choice.raw.at(-1);
      }, key);
      assert.equal(await page.getAttribute("#graduation","data-ending"), key);
      assert.equal(await page.textContent("#ending-title"), expected);
      assert.doesNotMatch(await page.textContent("#history-list"), /null|undefined/);
    }
    assert.deepEqual(errors,[]);
    console.log("PASS: gallery, notice, six distributions, stats, ending ranges, priority, per-game roll, B1/B2, early, graduation, persistence");
  } finally { await browser.close(); }
}
test().catch(error => { console.error(error); process.exitCode = 1; });
