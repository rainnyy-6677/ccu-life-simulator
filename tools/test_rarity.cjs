const {chromium}=require("playwright");
const assert=require("node:assert/strict");
const path=require("node:path");
const fs=require("node:fs");
const {pathToFileURL}=require("node:url");
const root=path.resolve(__dirname,"..");
const dir=path.join(root,"screenshots","rarity");
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try{
    let page=await browser.newPage({viewport:{width:1280,height:1000},reducedMotion:"no-preference"});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(6000);
    await page.goto(pathToFileURL(path.join(root,"dist/index.html")).href);
    const saved=["END001","END003","END005","END009","END010","END016","END024","DOR003-C"];
    await page.evaluate(ids=>localStorage.setItem("ccu.endings.v3",JSON.stringify(ids)),saved);
    await page.reload();
    for(const width of [1280,375,320]){
      await page.setViewportSize({width,height:width===1280?1000:850});
      await page.click("#gallery-button");
      await page.locator("#gallery img").evaluateAll(imgs=>Promise.all(imgs.map(x=>x.decode())));
      assert.equal(await page.textContent("#gallery-count"),"已解鎖 8 / 51");
      if(width!==320)await page.locator("#gallery").screenshot({path:path.join(dir,"gallery-"+width+".png")});
      assert(await page.evaluate(()=>find("gallery").scrollWidth<=find("gallery").clientWidth));
      assert.equal(await page.locator("#gallery select").count(),0);
      const checked=await page.evaluate(()=>{
        let checks=0;
        for(const button of find("tier-filter").children){
          button.click();
          const all=Object.keys(collectionInfo).filter(k=>!button.value||collectionInfo[k].tier===button.value);
          if(button.lastElementChild.textContent!==all.filter(id=>unlocked.has(id)).length+" / "+all.length)throw Error("counts");
          const ids=[...endingCatalog.keys()].filter(id=>all.includes(id));
          const list=find("gallery-list");
          if(list.children.length!==ids.length)throw Error("filter");
          ids.forEach((id,i)=>{
            const card=list.children[i];
            if(card.dataset.tier!==collectionInfo[id].tier)throw Error("wrong tier");
            if(unlocked.has(id)){
              if(card.querySelector("p").textContent!==endingCatalog.get(id).text||!card.querySelector("img").src.endsWith(id+".svg"))throw Error("wrong ending");
            }else if(card.querySelector("img,p")||card.textContent!==collectionInfo[id].tier+"？")throw Error("locked");
          });
          checks++;
        }
        return checks;
      });
      assert.equal(checked,5);
      await page.keyboard.press("Escape");
    }
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem(unlockKey))),saved);
    assert.deepEqual(await page.locator("#tier-filter small").allTextContents(),["8 / 51","3 / 18","2 / 26","2 / 6","1 / 1"]);
    await page.evaluate(()=>{
      startGame();
      for(const id of ["END005","END016"]){
        const row=endingCatalog.get(id);
        renderGraduation(row,unlockEnding(row));
        if(document.querySelector(".first-unlock")) throw Error("old unlock replay");
        if(find("ending-rarity").textContent!==(id==="END005"?"普通":"傳說")) throw Error(id);
      }
    });
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem(unlockKey))),saved);
    await page.close();
    page=await browser.newPage({viewport:{width:1280,height:930},reducedMotion:"no-preference"});
    page.on("pageerror",e=>errors.push(e.message));
    await page.goto(pathToFileURL(path.join(root,"dist/index.html")).href);
    await page.evaluate(()=>{drawPlayerName=()=>characterData.names[0];startGame();state.semester=8;});
    for(const [id,tier,slug,count] of [["END043","普通","common",0],["END044","稀有","rare",3],["END014","超稀有","ultra",8],["END016","傳說","legendary",12]]){
      await page.evaluate(async({id,tier})=>{
        if(collectionInfo[id].tier!==tier)throw Error(id);
        const row=endingCatalog.get(id);
        state.early=false;
        renderGraduation(row,unlockEnding(row));
        await find("ending-art").firstChild.decode();
        for(const anim of find("ending-rarity").getAnimations({subtree:true})){anim.pause();anim.currentTime=670;}
      },{id,tier});
      assert.equal(await page.textContent("#ending-rarity .tier-badge"),tier);
      assert.equal(await page.locator(".first-unlock").count(),1);
      assert.equal(await page.locator(".first-unlock i").count(),count);
      await page.locator(".graduation-cover").screenshot({path:path.join(dir,slug+".png")});
      await page.evaluate(id=>{const row=endingCatalog.get(id);renderGraduation(row,unlockEnding(row));},id);
      assert.equal(await page.locator(".first-unlock").count(),0);
    }
    await page.reload();
    assert(await page.evaluate(()=>{syncUnlocks();return unlocked.has("END044")&&!unlockEnding(endingCatalog.get("END044"))&&collectionInfo.END016.tier==="傳說"&&!unlockEnding(endingCatalog.get("END016"));}));
    assert.deepEqual(errors,[]);
    console.log("PASS 15 rarity checks, no type dropdown, saved IDs, first unlock, repeat and reload; real END016 legendary; previous unlocks retained");
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
