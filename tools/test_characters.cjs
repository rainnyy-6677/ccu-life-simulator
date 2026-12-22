const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");
const root = path.resolve(__dirname, "..");

async function main() {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || "msedge" });
  try {
    const page = await browser.newPage({ viewport: {width:1280,height:920}, reducedMotion:"reduce" });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("requestfailed", req => errors.push(req.url()));
    await page.goto(pathToFileURL(path.join(root, "index.html")).href);
    const coverage = await page.evaluate(()=>{
      const names=new Set(), departments=new Set(), avatars=new Set(), mottos=new Set();
      const ranges={academics:[30,92],energy:[55,95],social:[30,75],stress:[5,30],money:[9000,9000]};
      const pairs={"顧北辰":"assets/portraits/gu_beichen.png","柳如煙":"assets/portraits/liu_ruyan.png"};
      const seasonal=["聖誕阿鳳","鹿過早八","雪人融融","禮物阿橘","薑餅學長","水豚暖暖","平安夜貓","企鵝小派","樹懶得動","鈴鐺阿柴"];
      seasonal.forEach((name,i)=>pairs[name]="assets/portraits/christmas_"+String(i+1).padStart(3,"0")+".png");
      const counts=Object.fromEntries(Object.keys(pairs).map(name=>[name,0]));
      const others=characterData.names.filter(name=>!pairs[name]);
      if(others.length!==68||new Set(characterData.names).size!==80) throw Error("names");
      const total=characterData.nameWeights.reduce((a,b)=>a+b,0);
      const expectedWeight=name=>name==="顧北辰"?340:name==="柳如煙"?476:seasonal.includes(name)?170:63;
      if(total!==6800 || characterData.names.some((name,i)=>characterData.nameWeights[i] !== expectedWeight(name))) throw Error("weights");
      if(characterData.mottos.filter(m=>m.category==="渣人語錄").length!==15) throw Error("mottos");
      for(let i=0;i<100000;i++) {
        const p=createPlayer("ccu");
        if(pairs[p.name]){
          if(seasonal.includes(p.name)?!characterData.mottos.includes(p.motto):p.motto!==characterData.namedMottos[p.name])throw Error("motto pairing");
          if(p.avatar!==pairs[p.name]||characterData.avatars.includes(p.avatar))throw Error("pair");
          counts[p.name]++;
        }else if(!characterData.avatars.includes(p.avatar))throw Error("regular avatar");
        names.add(p.name); departments.add(p.department.id); avatars.add(p.avatar); mottos.add(p.motto.text);
        for(const [key,[min,max]] of Object.entries(ranges)) {
          const n=p.stats[key];
          if(!Number.isInteger(n)||n<min||n>max) throw Error(key);
        }
      }
      // 固定其餘抽樣，逐一掃過四個獨立抽樣區間。
      const original=Math.random;
      try {
        const pools=[characterData.names,characterData.departments,characterData.avatars,characterData.mottos];
        for(const [index,pool] of pools.entries()) {
          for(let k=0;k<pool.length;k++) {
            let n=0;
            const roll=index===0 ? (characterData.nameWeights.slice(0,k).reduce((a,b)=>a+b,0)+.5)/total : (k+.5)/pool.length;
            Math.random=()=>n++===index?roll:0;
            const p=createPlayer("ccu");
            [p.name,p.department,p.avatar,p.motto].forEach((value,j)=>{
              if(value!==(j===2&&pairs[p.name]?pairs[p.name]:j===3&&characterData.namedMottos[p.name]?characterData.namedMottos[p.name]:pools[j][index===j?k:0])) throw Error("linked pools");
            });
            if(Object.entries(ranges).some(([key,[min]])=>p.stats[key]!==min)) throw Error("stat coupling");
          }
        }
        const bins=new Map(characterData.names.map(n=>[n,0]));
        for(let i=0;i<6800;i++){
          Math.random=()=>(i+.5)/6800;
          const name=drawPlayerName();
          bins.set(name,bins.get(name)+1);
        }
        for(const [name,n] of bins)if(n!==expectedWeight(name))throw Error(name);
        for(const [index,name] of Object.keys(pairs).entries()){
          for(const value of [0,.99999]){
            let n=0;
            const start=characterData.nameWeights.slice(0,characterData.names.indexOf(name)).reduce((a,b)=>a+b,0);
            Math.random=()=>n++===0 ? (start+.5)/total : value;
            const p=createPlayer("ccu");
            if(p.name!==name||p.avatar!==pairs[name]||p.department!==characterData.departments.at(value?-1:0)||
              p.motto!==(characterData.namedMottos[name]??characterData.mottos.at(value?-1:0))||
              Object.entries(ranges).some(([key,r])=>p.stats[key]!==r[value?1:0]))throw Error("special coupling");
          }
        }
      } finally { Math.random=original; }
      return {sizes:[names.size,departments.size,avatars.size,mottos.size],counts};
    });
    assert.deepEqual(coverage.sizes,[80,31,72,74]);
    console.log(coverage.counts);
    for(const [name,count] of Object.entries(coverage.counts))assert(Math.abs(count-(name==="顧北辰"?5000:name==="柳如煙"?7000:2500))<600);
    const portraits=await page.evaluate(async()=>{
      const counts=new Map(characterData.avatars.map(path=>[path,0]));
      const original=Math.random;
      try {
        for(let i=0;i<12000;i++){
          Math.random=()=>(i+0.5)/12000;
          const path=pickRandom(characterData.avatars);
          counts.set(path,counts.get(path)+1);
        }
      } finally { Math.random=original; }
      for(const [path,count] of counts){
        const image=new Image();
        image.src=path;
        await image.decode();
        if(count!==200 || image.naturalWidth!==64 || image.naturalHeight!==64) throw Error(path);
      }
      for(const path of Object.values(characterData.namedAvatars)){
        const image=new Image();
        image.src=path;
        await image.decode();
        if(image.naturalWidth!==64||image.naturalHeight!==64)throw Error(path);
      }
      return [...counts.keys(),...Object.values(characterData.namedAvatars)];
    });
    assert.equal(portraits.filter(p=>p.includes("/human_")).length,38);
    assert.equal(portraits.filter(p=>p.includes("/special_")).length,22);
    assert.equal(new Set(portraits.map(p=>fs.readFileSync(path.join(root,p),"base64"))).size,72);
    const starts=[];
    for(let i=0;i<12;i++) {
      await page.click(i?"#restart":"#start");
      await page.click("#opening-confirm");
    await page.click("#chapter-continue");
      await page.waitForFunction(i=>!document.querySelector("#notice").open && state &&
        state.player!==window.lastPlayer && state.event && !state.answered, i);
      const player=await page.evaluate(async()=>{
        window.lastPlayer=state.player;
        await find("player-avatar").decode();
        return state.player;
      });
      assert.equal(player.stats.money,9000);
      assert.equal(await page.getAttribute("#player-avatar","src"),player.avatar);
      assert.equal(await page.textContent('#stats [data-stat="money"] dd'),player.name==="顧北辰"?"無上限黑卡":"NT$ 9,000");
      assert.equal(await page.textContent("#player-motto"),player.motto.text);
      starts.push(player);
    }
    const distinct=new Set(starts.map(p=>p.avatar));
    assert.ok(distinct.size>1);
    console.log("12 games, distinct avatars",distinct.size);
    await page.click("#choices button:enabled");
    assert.equal(await page.getAttribute("#player-avatar","src"),starts.at(-1).avatar);
    assert.equal(await page.evaluate(()=>state.player.avatar),starts.at(-1).avatar);
    assert.equal(await page.evaluate(()=>state.player.motto===window.lastPlayer.motto && find("player-motto").textContent===state.player.motto.text),true);
    // 僅在測試分頁輪播來源資料，檢查所有文字在不同寬度下的版面。
    await page.evaluate(()=>startGame());
    for (const width of [1280,1024,375,320]) {
      await page.setViewportSize({width,height:920});
      await page.evaluate(()=>{
        for(const [i,motto] of [...characterData.mottos,...Object.values(characterData.namedMottos)].entries()) {
          state.player.motto=motto;
          state.player.department=characterData.departments[i%characterData.departments.length];
          renderPlayer();
          const el=find("player-motto"), by=find("motto-author");
          if(el.textContent!==motto.text || by.hidden!==!motto.author ||
            by.textContent!==(motto.author?"——"+motto.author:"") ||
            getComputedStyle(el).fontWeight!=="700" || getComputedStyle(el).fontStyle!=="italic" ||
            getComputedStyle(el,"::before").content!=='"「"' || getComputedStyle(el,"::after").content!=='"」"' ||
            getComputedStyle(by).fontWeight!=="400" || getComputedStyle(by).fontStyle!=="normal" ||
            el.scrollWidth>el.clientWidth ||
            document.documentElement.scrollWidth>innerWidth) throw Error(motto.text);
        }
      });
    }
    if(process.argv.includes("--screenshots")) {
      const dir=path.join(root,"screenshots");
      fs.mkdirSync(dir,{recursive:true});
      for (const [width,mode] of [[1280,"author"],[375,"long"],[1280,"short"]]) {
        await page.setViewportSize({width,height:920});
        await page.evaluate(mode=>{
          const samples=characterData.mottos.filter(m=>Boolean(m.author)===(mode==="author"))
            .sort((a,b)=>a.text.length-b.text.length);
          state.player.motto=mode==="short"?samples[0]:samples.at(-1);
          renderPlayer();
        },mode);
        await page.locator(".character").screenshot({path:path.join(dir,mode+".png")});
        if(mode==="author") await page.locator("#game").screenshot({path:path.join(dir,"game.png")});
      }
    }
    assert.deepEqual(errors,[]);
    console.log("PASS 100,000 players, independent pools, 72 random + 2 fixed mottos x 4 widths");
  } finally { await browser.close(); }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
