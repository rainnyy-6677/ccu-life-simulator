const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");

(async () => {
  const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || "msedge"});
  try {
    const page = await browser.newPage({reducedMotion:"reduce"});
    // 這組案例驗證一般帳戶的實際扣款。
    await page.addInitScript(()=>addEventListener("DOMContentLoaded",()=>{drawPlayerName=()=>characterData.names[0];}));
    await page.goto(pathToFileURL(resolve(__dirname,"../index.html")).href);
    const report = await page.evaluate(()=>{
      const check = (ok, msg) => { if(!ok) throw Error(msg); };
      const baseline = {academics:50,energy:50,social:50,stress:50,money:9000};
      let answers=0, descriptions=0;
      check(absEvents.length===23,"ABS count");
      check(!basicEvents.some(e=>/^BAS(039|04\d|05[0-3])$/.test(e.id)),"legacy BAS IDs");
      const questions=new Set([...basicEvents,...absEvents].map(e=>e.question));
      check(questions.size===basicEvents.length+absEvents.length,"duplicate questions");
      for(const [i,event] of absEvents.entries()){
        check(event.id==="ABS"+String(i+1).padStart(3,"0"),event.id);
        check(event.choices.map(c=>c.id).join("")==="ABCD",event.id);
        for(const [j,c] of event.choices.entries()){
          startGame();
          Object.assign(state.player.stats,baseline);
          state.remainingPools=[basicEvents,campusEvents];
          showEvent(event);
          const button=find("choices").children[j];
          check(find("event-title").textContent===event.question && button.textContent===c.label,event.id);
          button.click();
          for(const [key,value] of Object.entries(baseline)){
            check(state.player.stats[key]===value+c.outcomes[0].effects[key],event.id+key);
          }
          const expected=c.outcomes[0].result ?? "";
          check(Boolean(expected)===(i>=15),event.id+" description");
          if(expected) descriptions++;
          check(state.history[0].result===expected && find("result").textContent===expected,event.id+" result");
          check(find("event-outcome").hidden===!expected && !find("reaction").hidden,event.id+" visibility");
          check(!find("next").disabled && !find("next").parentElement.hidden,event.id+" continue");
          find("next").click();
          check(find("event-outcome").hidden && !find("result").textContent,"clear result");
          check(find("reaction").hidden && !find("reaction").childElementCount,"clear reaction");
          check(basicEvents.includes(state.event) && !state.answered,"next");
          answers++;
        }
      }
      const original=Math.random;
      const permutations={};
      for(const hasAbs of [true,false]) {
        for(let i=0;i<3;i++) for(let j=0;j<2;j++){
          const draws=[(i+.5)/3,(j+.5)/2];
          Math.random=()=>draws.shift();
          const order=semesterPools(hasAbs).map(p=>p===basicEvents?"B":p===absEvents?"A":"R").join("");
          permutations[order]=(permutations[order]||0)+1;
        }
      }
      Math.random=original;
      // 在正式題庫逐一走過四學年所有上下學期組合，隔離提前結局的影響。
      const enter=enterSemester;
      let mask;
      enterSemester=()=>{
        if(state.semester%2===1){
          const second=(mask>>((state.semester-1)/2))&1;
          Math.random=()=>{ Math.random=original; return second ? .5 : .499999; };
        }
        enter();
      };
      for(mask=0;mask<16;mask++){
        startGame();
        for(let i=0;i<24;i++){
          Object.assign(state.player.stats,baseline,{stress:40});
          const choice=state.event.choices.find(c=>c.outcomes.length && c.outcomes.every(o=>!o.directEnding));
          chooseOption(choice);
          check(state.history[i].livingCost===((i+1)%3===0?800:0),"fee");
          advanceGame();
        }
        check(state.finished && !state.early && state.seenEventIds.size===24,"graduation");
        for(let s=1;s<=8;s++){
          const ids=state.history.filter(h=>h.semester===s).map(h=>h.eventId);
          const second=(mask>>Math.floor((s-1)/2))&1;
          check(ids.length===3 && ids.filter(id=>id.startsWith("BAS")).length===1,"BAS");
          check(ids.filter(id=>id.startsWith("ABS")).length===Number((s-1)%2===second),"ABS");
        }
      }
      return {answers,descriptions,permutations,combinations:mask};
    });
    assert.equal(report.answers,92);
    assert.equal(report.descriptions,32);
    assert.deepEqual(report.permutations,{ABR:1,ARB:1,BAR:1,BRA:1,RAB:1,RBA:1,BRR:2,RBR:2,RRB:2});
    console.log("PASS",report);
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
