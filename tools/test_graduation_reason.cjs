const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const path=require("node:path");
const {pathToFileURL}=require("node:url");
const root=path.resolve(__dirname,"..");
async function run(){
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try {
    const page=await browser.newPage({reducedMotion:"reduce",viewport:{width:1100,height:950}});
    await page.goto(pathToFileURL(path.join(root,"index.html")).href);
    await page.click("#start");
    await page.click("#opening-confirm");
    await page.click("#chapter-continue");
    page.setDefaultTimeout(4000);
    await page.waitForSelector("#choices button");
    const ids=await page.evaluate(()=>[...endingCatalog.keys()]);
    assert.equal(ids.length,51);
    const shots=["END001","END009","END010","END008","END043","CAM010-B","END044","DOR003-C"];
    const folder=path.join(root,"screenshots","graduation");
    require("node:fs").mkdirSync(folder,{recursive:true});
    let count=0;
    for(const id of ids){
      const n=Number(id.slice(3));
      const earlyStat=await page.evaluate(id=>{
        const row=endingCatalog.get(id);
        return ["體力","社交"].includes(row.stat)?row.source_range==="0-20%":
          row.stat==="壓力"&&row.source_range==="80-100%";
      },id);
      const direct=!id.startsWith("END");
      const money=n>=38&&n<=42;
      for(const early of earlyStat?[true,false]:[direct||money]){
        const capture=shots.includes(id)&&(id!=="END001"||early);
        if(id==="DOR003-C")await page.setViewportSize({width:375,height:1200});
        const info=await page.evaluate(({id,early})=>{
          startGame();
          const row=endingCatalog.get(id);
          state.semester=early?3:8;
          state.early=early;
          renderGraduation(row);
          const reason=document.querySelector("#graduation-reason");
          return [reason.offsetHeight>0,reason.querySelector("p").textContent,
            document.querySelector("#ending-stage").textContent,document.querySelector("#ending-title").textContent===row.text,
            document.documentElement.scrollWidth<=innerWidth,row.stat];
        },{id,early});
        const lines=await page.locator("#epilogue-copy p").allTextContents();
        assert.deepEqual(lines.map(line=>line.split("｜")[0]),["那年的你","這段時間的你","現在的你"]);
        assert(lines[0].includes(await page.evaluate(()=>state.player.name==="顧北辰"?"無上限黑卡":"NT$ 9,000")));
        if(early){
          assert(lines[2].includes("大二上"),id);
          assert.doesNotMatch(lines[2],/順利畢業|八個學期|大四下|四年/);
        }else if(n===8||n===10)assert(lines[2].includes("退學"),id);
        else if(n>=9&&n<=14)assert(lines[2].includes("還沒達到畢業要求"),id);
        else assert(lines[2].includes("順利畢業"),id);
        const show=early||(n>=8&&n<=14);
        assert.equal(info[0],show,id);
        assert.equal(Boolean(info[1]),show,id);
        assert(info[2].startsWith(early ? "大二上 · 提前結局" : "大四下 · "),id);
        assert.equal(await page.isVisible(".graduation-cover #review-status"),!show,id);
        assert.equal(await page.isVisible(".graduation-cover #graduation-reason"),show,id);
        assert.deepEqual(await page.locator("#graduation > .book-actions button").allTextContents(),
          ["翻開人生故事書","結局圖鑑","重新開始遊戲"]);
        assert(info[3]&&info[4],id);
        if(early&&!direct)assert(info[1].includes(info[5]),id);
        if(direct)assert(info[1].includes({"CAM003-A":"怪味","CAM010-B":"二一門","DOR003-C":"香水","FOD001-B1":"魷魚","SOC006-B":"高爾夫","SPE001-C":"地瓜球"}[id]));
        if(!early&&show)assert(info[1].includes(n===8?"健身":n===10?"未能完成":"延長修業"));
        count++;
        if(capture){
          await page.locator("#ending-art img").evaluate(img=>img.decode());
          await page.evaluate(()=>window.scrollTo(0,0));
          const area=await page.evaluate(()=>{
            const a=document.querySelector(".graduation-cover").getBoundingClientRect();
            const b=document.querySelector("#graduation-reason").getBoundingClientRect();
            return {x:a.x-8,y:a.y-8,width:a.width+16,height:Math.max(a.bottom,b.bottom)-a.y+20};
          });
          await page.screenshot({path:path.join(folder,id+".png"),clip:area,animations:"disabled"});
        }
      }
    }
    console.log("PASS",ids.length,"endings",count,"cases");
  } finally {await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1});
