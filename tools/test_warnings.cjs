const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");

(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "msedge" });
  try {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(resolve(__dirname, "../index.html")).href);
    await page.click("#start");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    await page.waitForSelector("#choices button");
    for (const [key, normal, danger] of [
      ["energy", "體力不足，該休息了！", "快撐不住了！"],
      ["social", "快變成邊緣人了！", "社交能力瀕臨崩潰！"],
      ["stress", "壓力有點大，該放鬆了！", "快要精神崩潰了！"]
    ]) {
      const values = key === "stress" ? [74,75,89,90,99,89,74,100] : [26,25,11,10,1,11,26,0];
      const actual = await page.evaluate(({key,values}) => values.map(v => {
        state.player.stats[key] = v;
        renderPlayer();
        const el = document.querySelector('[data-stat="'+key+'"] dt .stat-warning');
        return el ? [el.textContent, el.classList.contains("danger")] : null;
      }), {key,values});
      const n = [normal,false], d = [danger,true];
      assert.deepEqual(actual,[null,n,n,d,d,n,null,null]);
    }
    await page.evaluate(() => {
      startGame();
      Object.assign(state.player.stats,{academics:5,energy:30,social:30,stress:70});
    });
    async function choose(id, choice) {
      const index = await page.evaluate(([id,choice]) => {
        showEvent(campusEvents.find(e => e.id === id));
        return state.event.choices.findIndex(c => c.id === choice);
      }, [id,choice]);
      assert.ok(index >= 0);
      await page.locator("#choices button").nth(index).click();
    }
    await choose("DOR001","C");
    assert.equal(await page.locator(".stat-warning.danger").count(),3);
    for (const width of [1280,991,768,375,320]) {
      await page.setViewportSize({width,height:900});
      assert.ok(await page.locator(".stat-warning").evaluateAll(nodes => nodes.every(el => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && el.scrollWidth <= el.clientWidth + 1 &&
          rect.bottom <= el.closest(".stat-row").querySelector("dd").getBoundingClientRect().top;
      })), "layout " + width);
    }
    await choose("DOR002","B");
    assert.deepEqual(await page.locator(".stat-warning").allTextContents(),["體力不足，該休息了！","快變成邊緣人了！"]);
    await choose("DOR002","B");
    assert.equal(await page.locator(".stat-warning").count(),0);
    console.log("PASS warnings: boundaries, event transitions, five viewport widths");
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });