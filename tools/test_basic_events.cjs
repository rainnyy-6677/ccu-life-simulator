const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");

(async () => {
  const browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || "msedge"});
  try {
    const page = await browser.newPage({reducedMotion:"reduce"});
    // 這組案例驗證一般帳戶的實際扣款。
    await page.addInitScript(()=>addEventListener("DOMContentLoaded",()=>{drawPlayerName=()=>characterData.names[0];}));
    await page.goto(pathToFileURL(resolve(__dirname,"../index.html")).href);
    const report = await page.evaluate(() => {
      const first = new Set();
      const baseline = {academics:50, energy:50, social:50, stress:50, money:9000};
      let count = 0;
      for (const [i,event] of basicEvents.entries()) {
        if (event.id !== "BAS"+String(i+1).padStart(3,"0") ||
            event.choices.map(c=>c.id).join("") !== "ABCD") throw Error(event.id);
        for (const [j,choice] of event.choices.entries()) {
          startGame();
          first.add(state.event.id);
          state.seenEventIds.clear();
          state.remainingPools=[campusEvents,campusEvents];
          Object.assign(state.player.stats, baseline);
          showEvent(event);
          const button = document.querySelectorAll("#choices button")[j];
          if (button.textContent !== choice.label || find("event-title").textContent !== event.question)
            throw Error(event.id+" text");
          button.click();
          for (const [key,value] of Object.entries(baseline)) {
            const delta = choice.outcomes[0].effects[key];
            if (!Number.isFinite(delta) || state.player.stats[key] !== value+delta)
              throw Error(event.id+choice.id+" "+key);
          }
          if (state.history.length !== 1 || state.history[0].result !== "" ||
              !find("event-outcome").hidden || !state.upcomingEvent) throw Error(event.id+" result");
          find("next").click();
          if (!campusEvents.includes(state.event) || state.answered) throw Error(event.id+" next");
          count++;
        }
      }
      for (const [key,value] of Object.entries({academics:1,energy:1,social:1,stress:99,money:1})) {
        startGame();
        const event = basicEvents.find(e => e.choices.some(c =>
          key==="stress" ? c.outcomes[0].effects[key]>0 : c.outcomes[0].effects[key]<0));
        const choice = event.choices.find(c =>
          key==="stress" ? c.outcomes[0].effects[key]>0 : c.outcomes[0].effects[key]<0);
        Object.assign(state.player.stats,baseline,{[key]:key==="money" ? -choice.outcomes[0].effects.money : value});
        showEvent(event);
        chooseOption(choice);
        if (state.finished !== (key!=="academics") || (state.finished && !state.early)) throw Error(key);
      }
      return {count,first:first.size};
    });
    assert.equal(report.count,152);
    assert.ok(report.first>1);
    console.log("PASS BAS: choices, next, restart, early endings", report);
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
