// 只使用這次匯出的 01/02/07 核對，沒有提供來源時直接失敗。
const fs=require("node:fs"), assert=require("node:assert/strict");
const {chromium}=require("playwright");
const {resolve}=require("node:path");
const {pathToFileURL}=require("node:url");
const {master,options,endings}=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const stats=["academics","energy","social","stress","money"];
function effects(values,id){
  const changes={};
  for (const [j,key] of stats.entries()){
    const value=values[j];
    if(typeof value==="number") changes[key]=value;
    else if(value!=null){
      for (const part of value.split("\n")){
        const [,branch,num]=part.match(/^([A-Z]\d+)(?:[:：]\s*)?([+-]?\d+)$/);
        if(branch===id) changes[key]=Number(num);
      }
    }
  }
  return changes;
}
(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try{
    const page=await browser.newPage();
    // 這組案例驗證一般帳戶的實際扣款。
    await page.addInitScript(()=>addEventListener("DOMContentLoaded",()=>{drawPlayerName=()=>characterData.names[0];}));
    await page.goto(pathToFileURL(resolve(__dirname,"../index.html")).href);
    const {all,allEndings,unlinked}=await page.evaluate(()=>({
      all:[...eventCatalog,...basicEvents,...absEvents],allEndings:[...endingCatalog.values()],unlinked:unlinkedRows
    }));
    assert.deepEqual(all.map(e=>e.id).sort(),master.slice(1).map(row=>row[0].trim()).sort());
    assert.equal(allEndings.length,51);
    for(const [id,,,text] of endings.slice(1)) assert.equal(allEndings.find(e=>e.ending_id===id).text,text);
    const seen=new Set(), checks=[];
    let abilityCount=0,moneyCount=0,total=0;
    for(const e of all) for(const c of e.choices){
      const line=c.line||options.findIndex(x=>x[0]?.trim()===e.id)+1+"ABCD".indexOf(c.id);
      assert(!seen.has(line));seen.add(line);
      const x=options[line-1];
      assert.equal(c.id,x[2].normalize("NFKC"));
      assert.equal(c.label,String(x[3]));
      if(x[1]&&!e.issues?.length) assert.equal(e.question,x[1]);
      const ids=[...String(x[4]).matchAll(/結果 ID：([A-Z]\d+)/g)].map(m=>m[1]);
      if(ids.length) assert.deepEqual(c.outcomes.map(o=>o.id),ids);
      if(!c.outcomes.length){
        assert(e.issues.length && x[4]==null);
        assert.deepEqual(c.raw.slice(1,6),x.slice(5,10));
        continue;
      }
      let lower=0;
      for(const o of c.outcomes){
        total++;
        const expected=effects(x.slice(5,10),o.id);
        assert.deepEqual(o.effects,expected,e.id+" "+o.id);
        moneyCount+=Number("money" in expected);
        abilityCount+=Object.keys(expected).filter(k=>k!=="money").length;
        if(ids.length){
          const part=x[4].split("結果 ID："+o.id+"\n結果描述：")[1];
          assert.equal(o.result,x[4].split("結果 ID：")[0]+part.split("\n機率：")[0]);
          assert.equal(o.probability,Number(part.match(/機率：(\d+)%/)[1]));
          checks.push({event:e.id,choice:c.id,id:o.id,roll:(lower+o.probability/2)/100,expected});
        }else assert.equal(o.result,x[4]==null?undefined:String(x[4]));
        lower+=o.probability??100;
      }
      assert.equal(lower,100);
    }
    for(const entry of unlinked){
      assert.deepEqual(options[entry.line-1],entry.row);
      assert(!seen.has(entry.line));seen.add(entry.line);
    }
    assert.equal(seen.size,options.length-1);
    for(const check of checks){
      const observed=await page.evaluate(({event,choice,roll})=>{
        startGame();
        const e=campusEvents.find(x=>x.id===event);
        showEvent(e);
        Object.assign(state.player.stats,{energy:50,academics:50,social:50,stress:50,money:9000});
        const random=Math.random;
        try{
          Math.random=()=>roll;
          find("choices").children[e.choices.findIndex(c=>c.id===choice)].click();
          return [state.history[0].outcomeId,state.player.stats];
        }finally{ Math.random=random; }
      },check);
      assert.equal(observed[0],check.id);
      for(const key of stats)assert.equal(observed[1][key],(key==="money"?9000:50)+(check.expected[key]??0));
    }
    console.log("PASS", {rows:seen.size,total,abilityCount,moneyCount,branches:checks.length});
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
