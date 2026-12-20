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
    await page.goto(pathToFileURL(path.join(root,"index.html")).href);
    const rows = await page.evaluate(()=>Array.from(endingCatalog.values()));
    assert.equal(rows.length,49);
    const files = rows.map(r=>fs.readFileSync(path.join(root,"assets/endings",r.ending_id+".svg"),"utf8"));
    assert.equal(new Set(files).size,49);
    await page.click("#gallery-button");
    assert.equal(await page.textContent("#gallery-count"),"已解鎖 0 / 49");
    assert.equal(await page.locator("#gallery-list img").count(),0);
    assert.ok((await page.locator("#gallery-list li").allTextContents()).every(t=>t==="？"));
    assert.equal(photos.length,0);
    await page.click("#gallery button");
    await page.click("#start");
    await page.click("#notice .primary");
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
    await page.click("#notice .primary");
    await page.waitForSelector("#choices button");
    await page.click("#gallery-button");
    assert.equal(await page.textContent("#gallery-count"),"已解鎖 1 / 49");
    assert.ok(photos.length>0 && photos.every(s=>s.endsWith("/CAM003-A.svg")));
    await page.reload();
    await page.click("#gallery-button");
    assert.equal(await page.locator("#gallery-list .known").textContent(),first.text);
    await page.click("#gallery button");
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
      await page.click("#gallery-button");
      assert.equal(await page.textContent("#gallery-count"),"已解鎖 49 / 49");
      await page.evaluate(async()=>{
        const list=find("gallery-list");
        if(list.scrollWidth>list.clientWidth)throw Error("gallery overflow");
        for(const card of list.children){
          const img=card.querySelector("img");
          await img.decode();
          const id=img.src.split("/").pop().slice(0,-4);
          if(card.textContent!==endingCatalog.get(id).text)throw Error(id);
        }
      });
      await page.click("#gallery button");
    }
    assert.deepEqual(errors,[]);
    console.log("PASS 49 unique images, 49 captions, 0 locked image requests, restart, reload, money, 1280/375/320px");
  } finally {await browser.close();}
}
test().catch(e=>{console.error(e);process.exitCode=1;});
