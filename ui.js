const statLabels = {
  academics: "學業能力",
  energy: "體力",
  social: "社交能力",
  stress: "壓力值",
  money: "金錢"
};
const moneyFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 20 });
const moneyText = amount => "NT$ " + moneyFormat.format(amount);

// 從完整事件資料收集專屬結局，暫緩抽選的事件也保留圖鑑格與解鎖紀錄。
const endingCatalog = new Map(endingRows.map(row => [row.ending_id, row]));
for (const event of eventCatalog) {
  for (const choice of event.choices) {
    for (const { directEnding } of choice.outcomes) {
      if (directEnding) endingCatalog.set(directEnding.ending_id, directEnding);
    }
  }
}

function endingImage(id) {
  const image = document.createElement("img");
  image.alt = "";
  image.width = 640;
  image.height = 480;
  image.src = "assets/endings/" + encodeURIComponent(id) + ".svg";
  return image;
}

const find = id => document.getElementById(id);
const game = find("game");
const graduation = find("graduation");
const story = find("story");
const semesterTitle = find("semester-title");
const eventTitle = find("event-title");
const choices = find("choices");
const result = find("result");
const next = find("next");

function bindGameControls(hasEvents) {
  find("gallery-button").addEventListener("click", () => {
    syncUnlocks();
    const list = find("gallery-list");
    list.replaceChildren();
    let count = 0;
    for (const row of endingCatalog.values()) {
      const item = document.createElement("li");
      const known = unlocked.has(row.ending_id);
      if (known) {
        count++;
        item.classList.add("known");
        const caption = document.createElement("p");
        caption.textContent = row.text;
        item.append(endingImage(row.ending_id), caption);
      } else {
        item.textContent = "？";
        item.setAttribute("aria-label", "未解鎖");
      }
      list.append(item);
    }
    find("gallery-count").textContent = `已解鎖 ${count} / ${endingCatalog.size}`;
    find("gallery").showModal();
  });
  const start = find("start");
  start.disabled = !hasEvents;
  if (!hasEvents) {
    start.textContent = "事件資料庫建置中";
    return;
  }
  const notice = find("notice");
  for (const button of [start, find("restart"), find("graduation-restart")]) {
    button.addEventListener("click", () => {
      notice.returnValue = "";
      notice.showModal();
    });
  }
  notice.addEventListener("close", () => {
    if (notice.returnValue === "play") startGame();
  });
  next.addEventListener("click", event => {
    // 連點只採用第一次點擊。新事件也會在玩家選擇前鎖住繼續按鈕。
    if (event.detail <= 1) advanceGame();
  });
  game.addEventListener("keydown", event => {
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  });
}

// 換題或提前結算時沿用同一個提示與計時器。
const livingCostNotice = document.createElement("span");
livingCostNotice.className = "living-cost";
livingCostNotice.setAttribute("role", "status");
let livingCostTimer;

function clearLivingCost() {
  clearTimeout(livingCostTimer);
  livingCostNotice.remove();
  livingCostTimer = undefined;
}

function showLivingCost(amount) {
  clearLivingCost();
  livingCostNotice.textContent = `生活費 −$${amount}`;
  livingCostTimer = setTimeout(clearLivingCost, 2000);
}

function resetGameView() {
  clearLivingCost();
  find("home").hidden = true;
  graduation.hidden = true;
  delete graduation.dataset.ending;
  for (const id of ["ending-title", "ending-review", "ending-art", "growth-rows", "history-list"]) {
    find(id).replaceChildren();
  }
  game.hidden = false;
}

function animateEntry(element, animation) {
  element.classList.remove(animation);
  // 重新計算版面，讓同一個元素下次替換內容時能重播動畫。
  void element.offsetWidth;
  element.classList.add(animation);
}

function renderProgress() {
  const { semester, completedEvents, event, answered, upcomingEvent, history } = state;
  find("semester-count").textContent = `學期 ${semester} / ${TOTAL_SEMESTERS}`;
  if (semesterTitle.textContent !== semesterName(semester)) semesterTitle.textContent = semesterName(semester);
  find("journey-count").textContent = `已完成 ${semester - 1} / ${TOTAL_SEMESTERS} 學期`;
  find("journey-bar").value = semester - 1;
  const timeline = find("timeline");
  timeline.replaceChildren();

  for (let number = 1; number <= TOTAL_SEMESTERS; number++) {
    const term = document.createElement("li");
    term.textContent = semesterName(number);
    if (number < semester) term.classList.add("completed");
    if (number === semester) term.setAttribute("aria-current", "step");
    timeline.append(term);
  }

  const remaining = event && (!answered || upcomingEvent) ? EVENTS_PER_SEMESTER - completedEvents : 0;
  find("term-events").textContent = `本學期已完成 ${completedEvents} 件 · 剩餘 ${remaining} 件`;
  const recent = find("recent-events");
  recent.replaceChildren();
  const entries = history.slice(-3).reverse();
  if (!entries.length) {
    const empty = document.createElement("li");
    empty.textContent = "尚未做出選擇。";
    recent.append(empty);
  }
  for (const entry of entries) {
    const item = document.createElement("li");
    item.textContent = entry.choice;
    recent.append(item);
  }
}

// 僅供顯示，不參與能力計算或結局判定。
const statWarnings = {
  energy: [[11, 25, "體力不足，該休息了！"], [1, 10, "快撐不住了！", true]],
  social: [[11, 25, "快變成邊緣人了！"], [1, 10, "社交能力瀕臨崩潰！", true]],
  stress: [[75, 89, "壓力有點大，該放鬆了！"], [90, 99, "快要精神崩潰了！", true]]
};

function renderPlayer(changes = {}) {
  const { player } = state;
  find("player-name").textContent = player.name;
  find("player-campus").textContent = `${campuses[player.campusId].name} · ${player.department.name}`;
  find("player-avatar").src = player.avatar;
  find("player-motto").textContent = player.motto.text;
  const author = find("motto-author");
  author.hidden = !player.motto.author;
  author.textContent = player.motto.author ? `——${player.motto.author}` : "";
  const stats = find("stats");
  stats.replaceChildren();

  for (const [key, label] of Object.entries(statLabels)) {
    const row = document.createElement("div");
    const term = document.createElement("dt");
    const value = document.createElement("dd");
    const amount = player.stats[key];
    const difference = changes[key] ?? 0;
    row.className = "stat-row";
    row.dataset.stat = key;
    term.textContent = label;
    const warning = statWarnings[key]?.find(([min, max]) => amount >= min && amount <= max);
    if (warning) {
      const [, , message, danger] = warning;
      const notice = document.createElement("span");
      notice.className = danger ? "stat-warning danger" : "stat-warning";
      notice.textContent = message;
      term.className = "has-warning";
      term.append(notice);
    }
    if (key === "money" && livingCostTimer !== undefined) term.append(livingCostNotice);
    value.className = "stat-value";
    if (key === "money") value.textContent = moneyText(amount);
    else value.append(makeBar("stat", amount, difference));
    row.append(term, value);
    stats.append(row);
  }
}

function makeBar(type, amount, difference = 0) {
  const track = document.createElement("span");
  const fill = document.createElement("span");
  track.className = `${type}-track`;
  track.setAttribute("aria-hidden", "true");
  fill.className = `${type}-fill`;
  fill.style.setProperty("--amount", `${amount}%`);
  if (difference) {
    fill.style.setProperty("--previous", `${amount - difference}%`);
    fill.classList.add("changing");
  }
  track.append(fill);
  return track;
}

function renderQuestion(text) {
  eventTitle.textContent = text;
  eventTitle.classList.toggle("long-question", Array.from(text).length > 18);
}

function renderEvent() {
  const reaction = find("reaction");
  reaction.hidden = true;
  reaction.replaceChildren();
  renderProgress();
  renderPlayer();
  find("event-outcome").hidden = true;
  result.replaceChildren();
  choices.replaceChildren();
  const { event } = state;
  next.disabled = Boolean(event);
  next.parentElement.hidden = Boolean(event);
  next.textContent = "下一學期";
  story.dataset.category = event?.category ?? "campus";
  if (event) {
    renderQuestion(event.question);
    for (const choice of event.choices) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = choice.label;
      button.disabled = choice.outcomes?.length === 0;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        if (button.disabled) return;
        button.setAttribute("aria-pressed", "true");
        chooseOption(choice);
      });
      choices.append(button);
    }
  } else {
    renderQuestion("本學期沒有校園事件");
  }
  animateEntry(find("story-copy"), "story-enter");
}

function renderOutcome(choice, changes) {
  for (const button of choices.children) button.disabled = true;
  renderPlayer(changes);
  renderProgress();

  const { upcomingEvent, completedEvents, semester } = state;
  const shortage = !upcomingEvent && completedEvents < EVENTS_PER_SEMESTER
    ? " 本學期已無符合條件的新事件。" : "";
  result.textContent = (choice.result ?? "") + shortage;
  const reactionData = basicReactions[state.event.id]?.[choice.id];
  if (reactionData) {
    const reaction = find("reaction");
    const image = new Image(320, 240);
    image.alt = reactionData.alt;
    image.src = reactionData.image;
    const caption = document.createElement("figcaption");
    caption.textContent = reactionData.caption;
    reaction.replaceChildren(image, caption);
    reaction.hidden = false;
  }
  find("event-outcome").hidden = !result.textContent;
  next.textContent = upcomingEvent ? "下一個事件" :
    semester === TOTAL_SEMESTERS ? "查看畢業結算" : "下一學期";
  next.disabled = false;
  next.parentElement.hidden = false;
  (result.textContent ? result : next).focus();
}

// 使用已選定的結局來源，避免多個條件同時成立時誤報原因。
const earlyReasons = {
  體力: "你的體力已耗盡，無法繼續大學生活。",
  社交: "你的社交能力已耗盡，無法繼續大學生活。",
  金錢: "你的金錢已耗盡，無法負擔接下來的大學生活。",
  壓力: "你的壓力已超出負荷，無法繼續大學生活。"
};

const eventReasons = {
  "CAM003-A": "你覺得校園裡的怪味樹很香，外星人身分曝光，大學生活就此中斷。",
  "CAM010-B": "你走過二一門後，連續三學期有一半以上的科目不及格，因此被退學。",
  "DOR003-C": "神秘買家把你關起來研製宿舍限定香水，你無法回校上課。",
  "FOD001-B1": "你為了省下滷味錢參加魷魚遊戲，贏得最終獎金，大學生活就此告一段落。",
  "SOC006-B": "你在高爾夫球場遇到金主，從此被包養，大學生活就此中斷。",
  "SPE001-C": "你喝醉走進鳳梨田，被做成地瓜球，沒辦法再回教室上課。"
};

function graduationReason(ending, early) {
  const id = ending.ending_id;
  if (early) return eventReasons[id] || earlyReasons[ending.stat] || "";
  if (id === "END008") return "你選擇退學經營健身頻道，提前結束了大學學業。";
  if (id === "END010") return "你的學業表現未達要求，未能完成大學學業。";
  if (["END009", "END011", "END012", "END013", "END014"].includes(id)) {
    return "你的學業表現未達畢業要求，因此需要延長修業時間。";
  }
  return "";
}

function renderGraduation(ending) {
  const { player, initialStats, history } = state;
  graduation.dataset.ending = ending.ending_id;
  const reason = graduationReason(ending, state.early);
  find("graduation-reason").hidden = !reason;
  find("reason-text").textContent = reason;
  find("ending-stage").textContent = state.early
    ? semesterName(state.semester) + " · 提前結局"
    : reason ? "八個學期已完成" : "畢業快樂 · 八個學期已完成";
  find("ending-title").textContent = ending.text;
  find("ending-review").textContent = [player.name, `共做出 ${history.length} 次選擇`, history.at(-1)?.result].join("\n");
  find("ending-art").replaceChildren(endingImage(ending.ending_id));
  const growthRows = find("growth-rows");

  for (const [key, label] of Object.entries(statLabels)) {
    const row = document.createElement("tr");
    row.dataset.stat = key;
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = label;
    if (key === "money" && livingCostTimer !== undefined) heading.append(livingCostNotice);
    row.append(heading);

    const initial = initialStats[key];
    const final = player.stats[key];
    for (const [index, amount] of [initial, final].entries()) {
      const cell = document.createElement("td");
      if (key === "money") {
        cell.textContent = moneyText(amount);
      } else {
        const bar = makeBar("compare", amount);
        if (index === 0) bar.classList.add("initial");
        cell.append(bar);
      }
      row.append(cell);
    }
    growthRows.append(row);
  }

  renderHistory(history);
  game.hidden = true;
  graduation.hidden = false;
  animateEntry(graduation, "semester-enter");
  find("ending-title").focus();
}

function renderHistory(history) {
  // 預設展開最後有事件的學期，讓玩家直接看到最後一次選擇的結果。
  const historyList = find("history-list");
  const lastSemester = history.at(-1)?.semester;
  for (let semester = 1; semester <= state.semester; semester++) {
    const entries = history.filter(entry => entry.semester === semester);
    const group = document.createElement("details");
    group.open = semester === lastSemester;
    const heading = document.createElement("summary");
    heading.textContent = `${semesterName(semester)}（${entries.length} 個事件）`;
    group.append(heading);

    if (!entries.length) {
      const empty = document.createElement("p");
      empty.textContent = "本學期沒有事件紀錄。";
      group.append(empty);
    } else {
      const list = document.createElement("ol");
      for (const entry of entries) {
        const item = document.createElement("li");
        const title = document.createElement("strong");
        title.textContent = entry.choice;
        const outcome = document.createElement("p");
        outcome.textContent = entry.result;
        item.append(title, outcome);
        list.append(item);
      }
      group.append(list);
    }
    historyList.append(group);
  }
}
