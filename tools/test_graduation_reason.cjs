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
    await page.click("#notice .primary");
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
        const show=early||(n>=8&&n<=14);
        assert.equal(info[0],show,id);
        assert.equal(Boolean(info[1]),show,id);
        assert.equal(info[2].includes("畢業快樂"),!show,id);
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
