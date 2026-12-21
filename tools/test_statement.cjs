const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const path=require("node:path");
const {pathToFileURL}=require("node:url");
const root=path.resolve(__dirname,"..");
(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try {
    const page=await browser.newPage({reducedMotion:"reduce"});
    const errors=[];
    page.on("pageerror",error=>errors.push(error.message));
    page.setDefaultTimeout(5000);
    for(const width of [1280,375,320]){
      await page.setViewportSize({width,height:width===1280?900:640});
      await page.goto(pathToFileURL(path.join(root,"dist/index.html")).href);
      const modal=page.locator("#work-statement");
      assert(!await modal.isVisible());
      assert(await page.isEnabled("#start"));
      assert(await page.evaluate(()=>document.querySelector(".work-note").getBoundingClientRect().top>=find("start").getBoundingClientRect().bottom));
      await page.click("#statement-open");
      assert(await modal.isVisible());
      assert.equal(await modal.locator("h3").count(),5);
      assert.equal(await modal.locator("input").count(),0);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&find("work-statement").scrollWidth<=find("work-statement").clientWidth));
      if(width!==320)await modal.screenshot({path:path.join(root,"screenshots","statement-"+width+".png")});
      const scrolled=await modal.evaluate(d=>{d.scrollTop=d.scrollHeight;return d.scrollTop});
      if(width<400)assert(scrolled>0);
      await modal.locator("button").click();
      assert(!await modal.isVisible());
      assert.equal(await page.evaluate(()=>document.activeElement.id),"statement-open");
      await page.click("#statement-open");
      assert.equal(await modal.evaluate(d=>d.scrollTop),0);
      await page.keyboard.press("Escape");
      await page.click("#start");
      await page.click("#opening-confirm");
      await page.click("#chapter-continue");
      await page.waitForSelector("#choices button");
      assert(!await modal.isVisible());
    }
    assert.deepEqual(errors,[]);
    console.log("PASS 1280/375/320: placement, scroll, close, focus, Escape, start without consent");
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
