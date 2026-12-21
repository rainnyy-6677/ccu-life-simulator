const statLabels = {
  academics: "學業能力",
  energy: "體力",
  social: "社交能力",
  stress: "壓力值",
  money: "金錢"
};
const moneyFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 20 });
const moneyText = (amount, player) => hasBlackCard(player) ? "無上限黑卡" : "NT$ " + moneyFormat.format(amount);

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

const tiers = ["普通", "稀有", "超稀有", "傳說"];

function renderGallery() {
  const list = find("gallery-list");
  const selected = find("tier-filter").querySelector('[aria-pressed="true"]').value;
  const counts = new Map(["", ...tiers].map(t => [t, {known:0, total:0}]));
  list.replaceChildren();
  for (const [id,row] of endingCatalog) {
    const info = collectionInfo[id];
    const known = unlocked.has(id);
    for (const key of ["",info.tier]) {
      const count = counts.get(key);
      count.total++;
      if (known) count.known++;
    }
    if (selected && selected !== info.tier) continue;
    const item = document.createElement("li");
    item.dataset.tier = info.tier;
    const badge = document.createElement("span");
    badge.className = "tier-badge";
    badge.textContent = info.tier;
    badge.title = info.english;
    item.append(badge);
    if (known) {
      item.classList.add("known");
      const caption = document.createElement("p");
      caption.textContent = row.text;
      item.append(endingImage(id), caption);
    } else {
      const mark = document.createElement("span");
      mark.className = "locked-mark";
      mark.textContent = "？";
      mark.setAttribute("aria-label","未解鎖");
      item.append(mark);
    }
    list.append(item);
  }
  for (const button of find("tier-filter").children) {
    const {known,total} = counts.get(button.value);
    button.lastElementChild.textContent = known + " / " + total;
  }
  find("gallery-count").textContent = "已解鎖 " + counts.get("").known + " / " + endingCatalog.size;
  find("gallery-matches").textContent = list.children.length ? "顯示 " + list.children.length + " 種" : "此分類目前沒有結局";
}

function bindGallery() {
  const bar = find("tier-filter");
  for (const tier of ["", ...tiers]) {
    const button = document.createElement("button");
    button.type = "button";
    button.value = tier;
    button.dataset.tier = tier;
    button.setAttribute("aria-pressed", String(!tier));
    button.append(tier || "全部", document.createElement("small"));
    button.onclick = () => {
      for (const child of bar.children) child.setAttribute("aria-pressed", String(child === button));
      renderGallery();
    };
    bar.append(button);
  }
  find("gallery-button").addEventListener("click", () => {
    syncUnlocks();
    bar.firstElementChild.click();
    find("gallery").showModal();
    find("gallery").scrollTop = 0;
  });
}

function showRarity(id, first) {
  const tier = collectionInfo[id].tier;
  const slot = find("ending-rarity");
  slot.dataset.tier = tier;
  slot.replaceChildren();
  const badge = document.createElement("span");
  badge.className = "tier-badge";
  badge.textContent = tier;
  badge.title = collectionInfo[id].english;
  slot.append(badge);
  if (!first) return;
  const notice = document.createElement("span");
  notice.className = "first-unlock";
  notice.textContent = "首次解鎖";
  if (tier !== "普通") {
    const count = tier === "傳說" ? 12 : tier === "超稀有" ? 8 : 3;
    for (let i=0; i<count; i++) {
      const spark = document.createElement("i");
      spark.style.setProperty("--angle", (360*i/count)+"deg");
      spark.style.setProperty("--delay", (i%3)*95+"ms");
      notice.append(spark);
    }
  }
  slot.append(notice);
}

function bindGameControls(hasEvents) {
  bindGallery();
  find("statement-open").addEventListener("click", () => {
    const statement = find("work-statement");
    statement.showModal();
    statement.scrollTop = 0;
  });
  const start = find("start");
  start.disabled = !hasEvents;
  if (!hasEvents) {
    start.textContent = "事件資料庫建置中";
    return;
  }
  bindOpening([start, find("restart"), find("graduation-restart")]);
  find("book-gallery").addEventListener("click", () => find("gallery-button").click());
  find("read-book").addEventListener("click", () => {
    const book = find("life-book");
    setBookOpen(book.hidden);
    if (book.hidden) return;
    find("history-title").focus({preventScroll:true});
    find("history-title").scrollIntoView({block:"start"});
  });
  game.addEventListener("keydown", event => {
    if (event.repeat && (event.key === "Enter" || event.key === " ")) event.preventDefault();
  });
}

function bindOpening(triggers) {
  const modal = find("notice");
  let skip = find("skip-story");
  const confirm = find("opening-confirm");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let story = find("opening-story");
  let pending = null;
  let frame;
  let closing = false;

  function reveal() {
    cancelAnimationFrame(frame);
    for (const part of story.querySelectorAll(".unread")) part.classList.remove("unread");
    skip.hidden = true;
  }

  function typeStory() {
    // 逐字顯示但保留全文高度，避免閱讀途中按鈕移動。
    const letters = [];
    for (const paragraph of story.querySelectorAll("p")) {
      const text = paragraph.textContent;
      paragraph.setAttribute("aria-label", text);
      paragraph.replaceChildren();
      for (const char of text) {
        const span = document.createElement("span");
        span.textContent = char;
        span.setAttribute("aria-hidden", "true");
        span.className = "unread";
        paragraph.append(span);
        letters.push(span);
      }
    }
    skip.hidden = false;
    if (reduced.matches) return reveal();
    let index = 0;
    const start = performance.now();
    function tick(now) {
      while (index < letters.length && index * 35 < now - start) {
        letters[index++].classList.remove("unread");
      }
      if (index < letters.length) frame = requestAnimationFrame(tick);
      else skip.hidden = true;
    }
    frame = requestAnimationFrame(tick);
  }

  // 保留原始段落範本，重開時重新帶入當局資料。
  const template = story.cloneNode(true);
  function open() {
    if (pending || modal.open || closing) return;
    find("prologue-page").hidden = false;
    find("chapter-page").hidden = true;
    modal.setAttribute("aria-labelledby", "opening-title");
    story = find("opening-story");
    skip = find("skip-story");
    pending = createGameState();
    const { player, initialStats, semester } = pending;
    const age = player.age ?? 18;
    story.replaceChildren(...template.cloneNode(true).childNodes);
    find("opening-age").textContent = age === 18 ? "十八" : String(age);
    const card = hasBlackCard(player);
    find("opening-funds").textContent = card ? moneyText(initialStats.money, player) : moneyFormat.format(initialStats.money) + " 元生活費";
    find("opening-cost").closest("li").hidden = card;
    find("freshman-avatar").src = player.avatar;
    find("freshman-name").textContent = player.name;
    find("freshman-year").textContent = `${age} 歲 · ${semesterName(semester)}`;
    find("freshman-department").textContent = player.department.name;
    find("freshman-motto").textContent = player.motto.text;
    const credit = find("freshman-credit");
    credit.textContent = [player.motto.author, player.motto.source && `《${player.motto.source}》`].filter(Boolean).join(" ");
    credit.hidden = !credit.textContent;
    find("freshman-money").textContent = moneyText(initialStats.money, player);
    find("opening-interval").textContent = LIVING_COST_INTERVAL;
    find("opening-cost").textContent = moneyFormat.format(LIVING_COST);
    typeStory();
    modal.showModal();
    modal.scrollTop = 0;
  }

  function turnPage(run, term) {
    reveal();
    find("prologue-page").hidden = true;
    const page = find("chapter-page");
    page.hidden = false;
    modal.setAttribute("aria-labelledby", "chapter-title");
    story = find("chapter-copy");
    skip = find("chapter-skip");
    const {player, history} = run;
    const {stats} = player;
    find("chapter-number").textContent = chapterNumber(term);
    find("chapter-title").textContent = chapterTitle(term);
    find("chapter-progress").max = TOTAL_SEMESTERS;
    find("chapter-progress").value = term;
    find("chapter-count").textContent = `第 ${term} 章 ／ 共 ${TOTAL_SEMESTERS} 章 · 已做出 ${history.length} 次選擇`;
    find("chapter-name").textContent = player.name;
    find("chapter-money").textContent = moneyText(stats.money, player);
    find("chapter-avatar").src = player.avatar;
    const bars = find("chapter-stats");
    bars.replaceChildren();
    for (const [key,label] of Object.entries(statLabels)) {
      if (key === "money") continue;
      const row = document.createElement("div");
      row.dataset.stat = key;
      row.append(label, makeBar("stat", stats[key]));
      bars.append(row);
    }
    story.replaceChildren();
    const chapter = chapters[term - 1];
    for (const line of [chapter.story, chapter.quote]) {
      const p = document.createElement("p");
      p.textContent = line;
      story.append(p);
    }
    typeStory();
    if (!modal.open) modal.showModal();
    animateEntry(page, "story-enter");
    find("chapter-title").focus({preventScroll:true});
    modal.scrollTop = 0;
  }

  // 跨學期只預覽下一頁；真正的推進、抽題仍由 advanceGame 負責。
  next.addEventListener("click", event => {
    if (event.detail > 1 || modal.open || closing || !state || state.finished ||
        (state.event && !state.answered)) return;
    if (!state.upcomingEvent && state.semester < TOTAL_SEMESTERS) {
      pending = state;
      turnPage(state, state.semester + 1);
    } else {
      advanceGame();
    }
  });

  async function dismiss(play) {
    if (!pending || closing) return;
    closing = true;
    reveal();
    if (!reduced.matches) {
      await modal.animate([{opacity:1}, {opacity:0}], {duration:180, fill:"none"}).finished.catch(() => {});
    }
    const prepared = pending;
    pending = null;
    modal.close();
    if (play) {
      if (prepared === state) advanceGame();
      else startGame(prepared);
    }
    closing = false;
  }

  for (const trigger of triggers) trigger.addEventListener("click", open);
  skip.addEventListener("click", reveal);
  story.addEventListener("click", reveal);
  find("chapter-skip").addEventListener("click", reveal);
  find("chapter-copy").addEventListener("click", reveal);
  confirm.addEventListener("click", () => {
    if (pending && !closing && find("chapter-page").hidden) turnPage(pending, 1);
  });
  find("chapter-continue").addEventListener("click", event => {
    if (event.detail <= 1 && !find("chapter-page").hidden) dismiss(true);
  });
  find("opening-cancel").addEventListener("click", () => dismiss(false));
  modal.addEventListener("cancel", event => { event.preventDefault(); if (pending !== state) dismiss(false); else reveal(); });
  modal.addEventListener("keydown", event => {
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
  graduation.close();
  graduation.hidden = true;
  delete graduation.dataset.ending;
  find("review-avatar").removeAttribute("src");
  for (const id of ["ending-title", "ending-art", "growth-rows", "history-list"]) {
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
  find("semester-count").textContent = `${chapterNumber(semester)} · 學期 ${semester} / ${TOTAL_SEMESTERS}`;
  semesterTitle.textContent = chapterTitle(semester);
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
    if (key === "money") value.textContent = moneyText(amount, player);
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

function setBookOpen(open) {
  find("life-book").hidden = !open;
  const toggle = find("read-book");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "收合人生故事書" : "翻開人生故事書";
}

function renderGameReview(ending, reason) {
  const { player, early } = state;
  const { text, author, source } = player.motto;
  find("review-avatar").src = player.avatar;
  find("review-name").textContent = player.name;
  find("review-campus").textContent = campuses[player.campusId].name;
  find("review-department").textContent = player.department.name;
  find("review-motto").textContent = "「" + text + "」";
  const credit = find("review-credit");
  credit.hidden = !author && !source;
  credit.textContent = [author, source && `《${source}》`].filter(Boolean).join(" ");

  let status = "順利畢業";
  if (early) status = ending.ending_id === "CAM010-B" ? "退學（提前結局）" : "未畢業（提前結局）";
  else if (reason) status = ["END008", "END010"].includes(ending.ending_id) ? "退學" : "延畢";
  find("review-status").textContent = status;
}

function renderGraduation(ending, firstUnlock = false) {
  showRarity(ending.ending_id, firstUnlock);
  const { player, initialStats, history } = state;
  graduation.dataset.ending = ending.ending_id;
  if (typeof prepareLetter === "function") prepareLetter(ending.ending_id, state.semester, player.stats);
  const reason = graduationReason(ending, state.early);
  find("graduation-reason").hidden = !reason;
  find("reason-text").textContent = reason;
  const type = state.early ? "提前結局" : ending.category || "學期結算";
  find("ending-stage").textContent = `${semesterName(state.semester)} · ${type}`;
  find("review-status").hidden = Boolean(reason);
  setBookOpen(false);
  find("ending-title").textContent = ending.text;
  renderGameReview(ending, reason);
  find("ending-art").replaceChildren(endingImage(ending.ending_id));
  const growthRows = find("growth-rows");

  for (const [key, label] of Object.entries(statLabels)) {
    const row = document.createElement("tr");
    row.dataset.stat = key;
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = label;
    row.append(heading);

    const initial = initialStats[key];
    const final = player.stats[key];
    for (const [index, amount] of [initial, final].entries()) {
      const cell = document.createElement("td");
      if (key === "money") {
        cell.textContent = moneyText(amount, player);
      } else {
        const bar = makeBar("compare", amount);
        if (index === 0) bar.classList.add("initial");
        cell.append(bar);
      }
      row.append(cell);
    }
    growthRows.append(row);
  }

  renderBook();
  renderHistory(history);
  game.hidden = true;
  graduation.hidden = false;
  if (!graduation.open) graduation.show();
  animateEntry(graduation, "semester-enter");
  find("epilogue-title").focus({preventScroll:true});
  graduation.scrollIntoView({block:"start"});
}

function renderBook() {
  const { history, initialStats, player } = state;
  const copy = find("epilogue-copy");
  copy.replaceChildren();
  for (const text of epilogueLines(state, find("review-status").textContent)) {
    const p = document.createElement("p");
    const label = document.createElement("strong");
    const boundary = text.indexOf("｜") + 1;
    label.textContent = text.slice(0, boundary);
    p.append(label, text.slice(boundary));
    copy.append(p);
  }
  const totals = find("book-totals");
  totals.replaceChildren();
  for (const [label, value] of [
    ["已完成章節", `${completedChapters(state)} / ${TOTAL_SEMESTERS}`],
    ["經歷事件", `${history.length} 件`],
    ["入學生活費", moneyText(initialStats.money, player)],
    ["最後餘額", moneyText(player.stats.money, player)]
  ]) {
    const item = document.createElement("div");
    const number = document.createElement("strong");
    number.textContent = value;
    item.append(label, number);
    if (label === "最後餘額" && livingCostTimer !== undefined) item.append(livingCostNotice);
    totals.append(item);
  }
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
    const mark = semester <= completedChapters(state) ? "已完成" : "提前結束";
    heading.textContent = `${chapterNumber(semester)}｜${chapterTitle(semester)} · ${entries.length} 件 · ${mark}`;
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
        const source = [...campusEvents, ...basicEvents, ...absEvents].find(e => e.id === entry.eventId);
        const question = document.createElement("p");
        question.className = "memory-question";
        question.textContent = source?.question || entry.title || entry.eventId;
        item.append(question, title);
        if (entry.result) item.append(outcome);
        list.append(item);
      }
      group.append(list);
    }
    historyList.append(group);
  }
}
