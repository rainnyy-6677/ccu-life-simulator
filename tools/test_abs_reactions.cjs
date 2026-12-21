const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const {resolve}=require("node:path");
const {pathToFileURL}=require("node:url");
const fs=require("node:fs");
const root=resolve(__dirname,"..");
(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try{
    const page=await browser.newPage({reducedMotion:"reduce"});
    page.setDefaultTimeout(5000);
    await page.goto(pathToFileURL(resolve(root,"dist/index.html")).href);
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    const out=resolve(root,"screenshots");
    fs.mkdirSync(out,{recursive:true});
    for(const width of [1280,320]){
      await page.setViewportSize({width,height:1000});
      const captions=new Set();
      for(let i=1;i<=23;i++)for(const id of "ABCD"){
        const key="ABS"+String(i).padStart(3,"0")+"_"+id;
        const caption=await page.evaluate(async({i,id,key})=>{
          startGame();
          Object.assign(state.player.stats,{academics:50,social:50,energy:50,stress:50,money:9000});
          state.remainingPools=[basicEvents,campusEvents];
          const e=absEvents[i-1];
          showEvent(e);
          const fig=find("reaction");
          if(!fig.hidden||fig.children.length)throw Error("stale "+key);
          const j="ABCD".indexOf(id);
          find("choices").children[j].click();
          const img=fig.querySelector("img"),cap=fig.querySelector("figcaption");
          await img.decode();
          await document.fonts.ready;
          if(img.getAttribute("src")!=="assets/reactions/"+key+".png"||img.naturalWidth!==320||img.naturalHeight!==240||!img.alt||fig.hidden||!cap.offsetHeight||cap.scrollWidth>cap.clientWidth+1||img.offsetWidth>fig.clientWidth+1||document.documentElement.scrollWidth>innerWidth+1)throw Error(key+" overflow or mapping");
          if(find("result").textContent!==(e.choices[j].outcomes[0].result??""))throw Error(key+" description");
          return cap.textContent;
        },{i,id,key});
        assert(caption.trim()&&!captions.has(caption));
        captions.add(caption);
        if(width===1280?["ABS001_A","ABS014_C","ABS023_C"].includes(key):key==="ABS019_C"){
          await page.locator("#story").screenshot({path:resolve(out,key+"-game.png"),animations:"disabled"});
        }
        await page.evaluate(()=>{
          find("next").click();
          if(!find("reaction").hidden||find("reaction").childElementCount)throw Error("cleanup");
        });
      }
      console.log("PASS",width,captions.size);
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
