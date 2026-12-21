// 隔離測試只在瀏覽器分頁設定邊界條件，不寫入事件資料。
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

async function test() {
  const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || "msedge"});
  try {
    const page = await browser.newPage({reducedMotion:"reduce"});
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    // 這組案例驗證一般帳戶的實際扣款。
    await page.addInitScript(()=>addEventListener("DOMContentLoaded",()=>{drawPlayerName=()=>characterData.names[0];}));
    await page.goto(pathToFileURL(path.resolve(__dirname, "../index.html")).href);
    await page.click("#start");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    await page.waitForSelector("#choices button");
    await page.evaluate(()=>{
      window.answer = (money=0, directEnding) => {
        const choice = {label:"test",result:"test",effects:{money},directEnding};
        showEvent({id:"test-"+state.history.length,question:"test",choices:[choice]});
        find("choices").firstChild.click();
        chooseOption(choice);
        return state.player.stats.money;
      };
    });
    const balances = await page.evaluate(()=>{
      const amounts = [state.player.stats.money];
      for(let i=1;i<=9;i++){
        amounts.push(answer());
        // 刻意在兩題後跨學期，驗證計數不依賴當學期題數。
        if(i%2===0){state.semester++;enterSemester();}
      }
      return amounts;
    });
    assert.deepEqual(balances,[9000,9000,9000,8200,8200,8200,7400,7400,7400,6600]);
    assert.deepEqual(await page.evaluate(()=>state.history.map(h=>h.livingCost)),[0,0,800,0,0,800,0,0,800]);
    const badge = page.locator(".living-cost");
    assert.equal(await badge.textContent(),"生活費 −$800");
    assert.equal(await badge.evaluate(el=>getComputedStyle(el).color),"rgb(177, 39, 32)");
    await page.click("#next");
    assert.ok(await badge.isVisible());
    await badge.waitFor({state:"detached",timeout:3000});
    const combined=await page.evaluate(()=>{
      startGame(); answer(); answer();
      const balance=answer(-200);
      const {effects,changes,livingCost}=state.history.at(-1);
      return [balance,effects.money,changes.money,livingCost];
    });
    assert.deepEqual(combined,[8000,-200,-200,800]);
    await page.click("#restart");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    await page.waitForFunction(()=>state.history.length===0);
    assert.equal(await badge.count(),0);
    assert.deepEqual(await page.evaluate(()=>[state.player.stats.money,answer(),answer(),answer(150)]),[9000,9000,9000,8350]);
    for(const balance of [800,100]) {
      const result=await page.evaluate(amount=>{
        startGame();answer();answer();state.player.stats.money=amount;
        return [answer(),state.finished,state.early,graduation.dataset.ending];
      },balance);
      assert.deepEqual(result.slice(0,3),[0,true,true]);
      assert.match(result[3],/^END0(38|39|40|41|42)$/);
      assert.equal(await page.locator("#book-totals .living-cost").textContent(),"生活費 −$800");
      console.log(balance,"->",result);
    }
    const simultaneous=await page.evaluate(()=>{
      const original=Math.random;
      try {
        return [0,0.99].map(roll=>{
          startGame();answer();answer();state.player.stats.money=800;
          Math.random=()=>roll;
          answer(0,endingCatalog.get("SPE001-C"));
          return graduation.dataset.ending;
        });
      } finally {Math.random=original;}
    });
    assert.deepEqual(simultaneous,["END038","SPE001-C"]);
    assert.deepEqual(errors,[]);
    console.log("PASS balances",balances,"timer, restart, duplicate, event +/- and ending priority");
  } finally {await browser.close();}
}
test().catch(error=>{console.error(error);process.exitCode=1;});
