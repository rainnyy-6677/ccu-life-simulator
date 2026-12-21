// 正式首頁端到端測試。只透過 UI 操作，不攔截腳本或更動亂數和角色。
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

async function main() {
  const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || "msedge"});
  try {
    const page = await browser.newPage({reducedMotion:"reduce"});
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("requestfailed", r => errors.push(r.url()));
    const url = process.env.ALPHA_TEST_URL || pathToFileURL(path.resolve(__dirname, "../index.html")).href;
    await page.goto(url);
    assert.equal(await page.isEnabled("#start"), true);
    assert.match(await page.textContent("#start"), /開始遊戲/);
    const pool = await page.evaluate(()=>[...campusEvents,...basicEvents,...absEvents].map(e=>e.id));
    assert.ok(pool.length > 0);
    console.log("pool", pool.length, pool.join(","));
    const data=await page.evaluate(()=>{
      const stats={energy:50,social:50,academics:50,money:5000,stress:50};
      const ids=new Set();
      for(const key of Object.keys(stats)) {
        for(const value of [0,10,50,85,90,95]) {
          for(let i=0;i<10;i++) {
            const ending=resolveEnding({...stats,[key]:value},{graduation:true},
              options=>options[i%options.length],()=>false);
            ids.add(ending.ending_id);
          }
        }
      }
      for(const i of [0,1]) ids.add(resolveEnding(stats,{graduation:true},a=>a[i],()=>true).ending_id);
      for (const row of graduationPool({...stats,academics:100},()=>0)) ids.add(row.ending_id);
      const direct=campusEvents.flatMap(e=>e.choices.flatMap(c=>c.outcomes
        .filter(r=>r.directEnding).map(r=>r.directEnding.ending_id)));
      return {count:ids.size,direct};
    });
    assert.equal(data.count,45);
    console.log("Reachable via ending rules and live event pool",data);
    let advanced = false, changed = false, graduated = false;
    let directHit=false;
    for (let round=0;round<12 && !(advanced && changed && graduated && directHit);round++) {
      await page.click(round ? "#graduation-restart" : "#start");
      await page.click("#opening-confirm");
    await page.click("#chapter-continue");
      await page.waitForSelector("#choices button:enabled");
      const seen = new Set();
      for (let step=0;step<35;step++) {
        const current = await page.evaluate(()=>({
          card:state.player.name==="顧北辰", done:state.finished, semester:state.semester, event:state.event, stats:state.player.stats
        }));
        if (current.done) break;
        if (current.semester>1) advanced=true;
        const event=current.event;
        if (event) {
          assert.ok(pool.includes(event.id) && !seen.has(event.id));
          seen.add(event.id);
          assert.equal(await page.textContent("#event-title"),event.question);
          assert.equal(await page.locator("#stats .stat-track").count(),4);
          assert.doesNotMatch((await page.locator("#stats [data-stat]:not([data-stat=money])").allTextContents()).join(""),/[0-9%]/);
          assert.equal(await page.locator("#event-description,#effect-list,.stat-delta").count(),0);
          // 選擇風險較低的選項以測到畢業；抽選和分支均使用網頁原生亂數。
          const scores=event.choices.map(c=>Math.min(...c.outcomes.map(r=>{
            if (r.directEnding) return graduated ? 1000 : -1000;
            return Math.min(...Object.entries(current.stats).map(([k,v])=>{
              const after=v+(r.effects[k]??0);
              return k==="stress" ? 100-after : after;
            }));
          })));
          const indexes=event.choices.map((_,i)=>i).filter(i=>event.choices[i].outcomes.length);
          const index=indexes.sort((a,b)=>scores[b]-scores[a])[0];
          const choice=event.choices[index];
          const button=page.locator("#choices button").nth(index);
          assert.equal(await button.textContent(),choice.label);
          await button.click();
          const after=await page.evaluate(()=>({stats:state.player.stats,last:state.history.at(-1),done:state.finished}));
          const outcome=choice.outcomes.find(r=>r.id===after.last.outcomeId);
          const expected={...current.stats};
          for (const [key,delta] of Object.entries(outcome.effects)) {
            if(current.card && key==="money") continue;
            const value=expected[key]+delta;
            expected[key]=key==="money"?value:Math.max(0,Math.min(100,value));
            if(expected[key]!==current.stats[key]) changed=true;
          }
          const fee = !current.card && seen.size % 3 === 0 ? 670 : 0;
          expected.money = Math.max(0, expected.money - fee);
          assert.equal(after.last.livingCost, fee);
          assert.deepEqual(after.stats,expected);
          if(after.done) break;
          assert.ok((await page.textContent("#result")).startsWith(outcome.result ?? ""));
          assert.doesNotMatch(await page.textContent("#result"),/undefined|null/);
        }
        await page.click("#next");
        if (await page.isVisible("#chapter-continue")) await page.click("#chapter-continue");
      }
      await page.waitForSelector("#graduation");
      const id=await page.getAttribute("#graduation","data-ending");
      const summary=await page.evaluate(()=>[state.semester,state.early,state.history.length]);
      console.log("semester, early, choices, ending", ...summary,id);
      if (!summary[1] && summary[0]===8) {
        const terms = await page.evaluate(()=>Array.from({length:8},(_,i)=>
          state.history.filter(h=>h.semester===i+1).map(h=>h.eventId.slice(0,3))));
        for (const term of terms) {
          assert.equal(term.filter(id=>id==="BAS").length,1);
          assert.equal(term.length,3);
        }
        for (let i=0;i<8;i+=2) {
          assert.equal(terms.slice(i,i+2).flat().filter(id=>id==="ABS").length,1);
        }
        graduated=true;
      }
      if (data.direct.includes(id)) directHit=true;
      assert.ok(await page.textContent("#ending-title"));
      assert.equal(await page.locator("#growth-rows .compare-track").count(),8);
      assert.doesNotMatch((await page.locator("#growth-rows tr:not([data-stat=money])").allTextContents()).join(""),/[0-9%]/);
      assert.equal(await page.evaluate(id=>unlocked.has(id),id),true);
    }
    assert.ok(advanced && changed && graduated && directHit);
    await page.reload();
    await page.click("#gallery-button");
    assert.equal(await page.locator("#gallery-list li").count(),51);
    assert.ok(await page.locator("#gallery-list .known").count()>0);
    assert.deepEqual(errors,[]);
    console.log("PASS live homepage");
  } finally {await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
