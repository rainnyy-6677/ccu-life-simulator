const assert = require("node:assert/strict");
const {chromium} = require("playwright");
const {pathToFileURL} = require("node:url");
const path = require("node:path");

(async()=>{
  const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||"msedge"});
  try {
    const page=await browser.newPage({viewport:{width:320,height:840},reducedMotion:"reduce"});
    page.setDefaultTimeout(5000);
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    const url=pathToFileURL(path.resolve(__dirname,"../dist/index.html")).href;
    const quotes={
      "顧北辰":"女人，你這是在玩火🔥",
      "柳如煙":"哥哥若是忙，便去陪那些個好姐姐罷了，何苦來我這里應卯?"
    };
    for(const name of [...Object.keys(quotes),"陳昱安"]){
      const card=name==="顧北辰";
      const amount=card?"無上限黑卡":"NT$ 9,000";
      await page.goto(url);
      await page.evaluate(name=>{drawPlayerName=()=>name;},name);
      await page.click("#start");
      const motto=await page.textContent("#freshman-motto");
      if(quotes[name]) assert.equal(motto,quotes[name]);
      else assert(!Object.values(quotes).includes(motto));
      assert.equal(await page.textContent("#freshman-money"),amount);
      assert.equal(await page.isVisible("#opening-cost"),!card);
      assert(await page.evaluate(()=>find("notice").scrollWidth<=find("notice").clientWidth));
      await page.click("#opening-confirm");
      assert.equal(await page.textContent("#chapter-money"),amount);
      await page.click("#chapter-continue");
      await page.waitForSelector("#choices button");
      assert.equal(await page.textContent("#player-motto"),motto);
      assert.equal(await page.textContent("#stats [data-stat=money] dd"),amount);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      const result=await page.evaluate(()=>{
        const expense={id:"fee",choices:[{outcomes:[{effects:{}},{effects:{money:-99999}}]}]};
        const eligible=Boolean(drawFromPool([expense]));
        const denied=drawFromPool([{...expense,condition:()=>false}])===null;
        function answer(money,extra={}){
          const choice={label:"test",result:"test",effects:{money,academics:1},...extra};
          showEvent({id:"trial"+state.history.length,question:"test",choices:[choice]});
          chooseOption(choice);
        }
        const before=state.player.stats.academics;
        answer(100000);
        const income=state.player.stats.money;
        answer(-200);
        answer(-300);
        const {livingCost,changes}=state.history.at(-1);
        return {eligible,denied,income,livingCost,delta:changes.money,money:state.player.stats.money,
          academics:state.player.stats.academics-before};
      });
      assert.deepEqual(result,{eligible:card,denied:true,income:card?9000:109000,
        livingCost:card?0:800,delta:card?0:-300,money:card?9000:107700,academics:3});
      const saved=await page.evaluate(()=>{
        const run=createGameState();
        run.player=JSON.parse(JSON.stringify(state.player));
        run.player.stats.money=0;
        run.player.motto={text:"old"};
        startGame(run);
        const choice={label:"test",result:"test",effects:{money:-1}};
        showEvent({id:"zero",question:"test",choices:[choice]});
        chooseOption(choice);
        return [state.finished,state.player.motto.text,state.player.stats.money];
      });
      assert.deepEqual(saved,[!card,quotes[name]||"old",0]);
      if(card){
        for(const [key,limit] of [["energy",0],["social",0],["stress",100],["direct",0],["graduation",0]]){
          const ending=await page.evaluate(([key,limit])=>{
            startGame();
            state.player.stats.money=0;
            if(key==="graduation"){
              state.semester=8;
              finishGame();
            }else{
              const choice={label:"test",result:"test",effects:{money:-90000}};
              if(key==="direct")choice.directEnding=endingCatalog.get("DOR003-C");
              else state.player.stats[key]=limit;
              showEvent({id:"last",question:"test",choices:[choice]});
              chooseOption(choice);
            }
            const id=graduation.dataset.ending;
            return {id,stat:endingCatalog.get(id).stat,early:state.early};
          },[key,limit]);
          assert.equal(ending.early,key!=="graduation");
          if(key==="direct")assert.equal(ending.id,"DOR003-C");
          else if(key==="graduation")assert.notEqual(ending.stat,"金錢");
          else assert.equal(ending.stat,{energy:"體力",social:"社交",stress:"壓力"}[key]);
          assert.equal((await page.textContent("#book-totals")).split(amount).length,3);
          assert((await page.textContent("#epilogue-copy")).includes(amount));
          assert.equal((await page.textContent("#growth-rows [data-stat=money]")).split(amount).length,3);
        }
      }
      console.log("PASS",name,result);
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
