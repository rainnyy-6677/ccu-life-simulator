// 在新的瀏覽器環境驗證所有結局，包括尚未開放抽選的事件。
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {pathToFileURL} = require("node:url");
const root = path.resolve(__dirname, "..");

async function test() {
  const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || "msedge"});
  try {
    const page = await browser.newPage({reducedMotion:"reduce"});
    const errors = [], photos = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("requestfailed", req => errors.push(req.url()));
    page.on("request", req => {
      if(req.url().includes("/assets/endings/")) photos.push(req.url());
    });
    page.setDefaultTimeout(5000);
    // 這組案例驗證一般帳戶的實際扣款。
    await page.addInitScript(()=>addEventListener("DOMContentLoaded",()=>{drawPlayerName=()=>characterData.names[0];}));
    await page.goto(pathToFileURL(path.join(root,"index.html")).href);
    const rows = await page.evaluate(()=>Array.from(endingCatalog.values()));
    assert.equal(rows.length,51);
    const files = rows.map(r=>fs.readFileSync(path.join(root,"assets/endings",r.ending_id+".svg"),"utf8"));
    assert.equal(new Set(files).size,51);
    await page.click("#gallery-button");
    assert.equal(await page.textContent("#gallery-count"),"已解鎖 0 / 51");
    assert.equal(await page.locator("#gallery-list img").count(),0);
    assert.ok((await page.locator("#gallery-list .locked-mark").allTextContents()).every(t=>t==="？"));
    assert.equal(photos.length,0);
    await page.click("#gallery button");
    await page.click("#start");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    await page.waitForSelector("#choices button");
    assert.deepEqual(await page.evaluate(()=>{
      const samples=[];
      for(const money of [1500,0,1124000000]){
        state.player.stats.money=money;
        renderPlayer();
        samples.push(document.querySelector("[data-stat=money] dd").textContent);
      }
      return samples;
    }),["NT$ 1,500","NT$ 0","NT$ 1,124,000,000"]);
    const first=rows.find(r=>r.ending_id==="CAM003-A");
    await page.evaluate(row=>finishGame(row),first);
    await page.click("#graduation-restart");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    await page.waitForSelector("#choices button");
    await page.click("#gallery-button");
    assert.equal(await page.textContent("#gallery-count"),"已解鎖 1 / 51");
    assert.ok(photos.length>0 && photos.every(s=>s.endsWith("/CAM003-A.svg")));
    await page.reload();
    await page.click("#gallery-button");
    assert.equal(await page.locator("#gallery-list .known p").textContent(),first.text);
    await page.click("#gallery button");
    // 保留舊存檔，從正式事件池作答並重載，檢查同主題的結局不會互相覆蓋。
    await page.evaluate(()=>localStorage.setItem("ccu.endings.v3",JSON.stringify(["END044"])));
    await page.reload();
    const expected=["END044"];
    for (const [id,choiceId,money,stress,result,title] of [
      ["DOR003","C",109000,30,"有個神秘人花重金買下了你的特製香水","被神秘人抓走，關起來研製香水"],
      ["SOC006","B",8500,35,"沒想到遇到金主，你被包養了。","沒想到遇到金主，你被包養了🥳"]
    ]) {
      const key=id+"-"+choiceId;
      const index=await page.evaluate(([id,choiceId])=>{
        startGame();
        state.player.stats.stress=50;
        const event=campusEvents.find(e=>e.id===id);
        showEvent(event);
        return event.choices.findIndex(c=>c.id===choiceId &&
          c.outcomes.length===1 && c.outcomes[0].probability===100);
      },[id,choiceId]);
      assert.ok(index>=0);
      await page.locator("#choices button").nth(index).click();
      assert.deepEqual(await page.evaluate(()=>[state.early,state.player.stats.money,
        state.player.stats.stress,state.history.at(-1).result]),[true,money,stress,result]);
      assert.equal(await page.getAttribute("#graduation","data-ending"),key);
      assert.equal(await page.textContent("#ending-title"),title);
      await page.locator("#ending-art img").evaluate(img=>img.decode());
      assert.equal(await page.getAttribute("#ending-art img","src"),"assets/endings/"+key+".svg");
      expected.push(key);
      await page.reload();
      await page.click("#gallery-button");
      assert.equal(await page.textContent("#gallery-count"),"已解鎖 "+expected.length+" / 51");
      assert.deepEqual(await page.evaluate(()=>Array.from(unlocked).sort()),[...expected].sort());
      assert.ok((await page.locator("#gallery-list .known p").allTextContents()).includes(title));
      await page.click("#gallery button");
    }
    await page.evaluate(()=>startGame());
    for(const width of [1280,375,320]){
      await page.setViewportSize({width,height:850});
      await page.evaluate(async()=>{
        for(const [id,row] of endingCatalog){
          resetGameView();
          state.player.stats.money=1124000000;
          finishGame(row);
          const img=document.querySelector("#ending-art img");
          await img.decode();
          if(img.naturalWidth!==640 || img.naturalHeight!==480 ||
             !img.src.endsWith("/"+id+".svg") || find("ending-title").textContent!==row.text ||
             document.documentElement.scrollWidth>innerWidth ||
             find("growth-rows").querySelector("[data-stat=money] td:last-child").textContent!=="NT$ 1,124,000,000")
            throw Error("結算 "+id+" "+innerWidth);
        }
      });
      await page.click("#book-gallery");
      assert.equal(await page.textContent("#gallery-count"),"已解鎖 51 / 51");
      await page.evaluate(async()=>{
        const list=find("gallery-list");
        if(list.scrollWidth>list.clientWidth)throw Error("gallery overflow");
        for(const card of list.children){
          const img=card.querySelector("img");
          await img.decode();
          const id=img.src.split("/").pop().slice(0,-4);
          if(card.querySelector("p").textContent!==endingCatalog.get(id).text)throw Error(id);
        }
      });
      await page.click("#gallery button");
    }
    assert.deepEqual(errors,[]);
    console.log("PASS 51 unique images, 51 captions, 0 locked image requests, restart, reload, money, 1280/375/320px");
  } finally {await browser.close();}
}
test().catch(e=>{console.error(e);process.exitCode=1;});
