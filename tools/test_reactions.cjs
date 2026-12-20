const {chromium} = require("playwright");
const sharp = require("sharp");
const {createHash} = require("node:crypto");
const assert = require("node:assert/strict");
const {resolve} = require("node:path");
const {pathToFileURL} = require("node:url");

(async () => {
  const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || "msedge"});
  try {
    const page = await browser.newPage({viewport:{width:1366,height:1100},reducedMotion:"reduce"});
    await page.goto(pathToFileURL(resolve(__dirname,"../index.html")).href);
    const events = await page.evaluate(()=>basicEvents.map(e=>e.id));
    const pixels=new Set(), captions=new Set();
    assert.equal(events.length,38);
    for (const eventId of events) for (const id of "ABCD") {
      await page.evaluate(eventId=>{
        startGame();
        state.remainingPools=[campusEvents,campusEvents];
        showEvent(basicEvents.find(e=>e.id===eventId));
      },eventId);
      assert.equal(await page.locator("#reaction").isVisible(),false);
      await page.locator("#choices button").nth("ABCD".indexOf(id)).click();
      const img = page.locator("#reaction img");
      await img.evaluate(el=>el.decode());
      assert.equal(await img.getAttribute("src"),"assets/reactions/"+eventId+"_"+id+".png");
      assert.deepEqual(await img.evaluate(el=>[el.naturalWidth,el.naturalHeight]),[320,240]);
      const data=await sharp(resolve(__dirname,"..",await img.getAttribute("src"))).ensureAlpha().raw().toBuffer();
      assert(new Set(data).size>3);
      const hash=createHash("sha256").update(data).digest("hex");
      assert(!pixels.has(hash),eventId+id);
      pixels.add(hash);
      assert.deepEqual(await img.evaluate(el=>[el.width,el.height]),[320,240]);
      const caption=await page.textContent("#reaction figcaption");
      assert.equal(caption, await page.evaluate(([eventId,id])=>basicReactions[eventId][id].caption,[eventId,id]));
      assert(caption.trim() && !captions.has(caption));
      captions.add(caption);
      assert.equal(await page.evaluate(()=>state.history.at(-1).result),"");
      if (eventId==="BAS023" && process.argv.includes("--screenshots")) {
        await page.evaluate(()=>document.fonts.ready);
        await page.screenshot({path:resolve(__dirname,"../screenshots/BAS023_"+id+".png"),fullPage:true});
      }
      await page.click("#next");
      assert.equal(await img.count(),0);
      await page.click("#choices button:enabled");
      assert.equal(await img.count(),0);
    }
    console.log("PASS unique images",pixels.size,"captions",captions.size,"sizing, cleanup, general events");
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
