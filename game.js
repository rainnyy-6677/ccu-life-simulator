const TOTAL_SEMESTERS = 8;
const EVENTS_PER_SEMESTER = 3;
const LIVING_COST_INTERVAL = 3;
const LIVING_COST = 670;
const directEventIds = new Set(["CAM003","CAM010","DOR003","FOD001","SOC006","SPE001"]);
const directEventWeight = 0.79;
const DEFAULT_CAMPUS = "ccu";
const years = ["大一", "大二", "大三", "大四"];
const campusEvents = typeof generatedEvents !== "undefined" && Array.isArray(generatedEvents)
  ? generatedEvents : [];
const basicEvents = typeof generatedBasicEvents !== "undefined" ? generatedBasicEvents : [];
const absEvents = typeof generatedAbsEvents !== "undefined" ? generatedAbsEvents : [];
const hasEventPools = basicEvents.length > 0 && campusEvents.length > 0 && absEvents.length > 0;
let state;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(items) {
  return items[randomInt(0, items.length - 1)];
}

const totalNameWeight = characterData.nameWeights.reduce((sum, weight) => sum + weight, 0);

function drawPlayerName() {
  let ticket = Math.floor(Math.random() * totalNameWeight);
  for (const [index, weight] of characterData.nameWeights.entries()) {
    if (ticket < weight) return characterData.names[index];
    ticket -= weight;
  }
  throw new Error("姓名權重資料不完整");
}

// 由既有姓名判定，舊角色資料不需要額外的旗標或特殊金額。
function hasBlackCard(player) {
  return player?.name === "顧北辰";
}

function createPlayer(campusId) {
  const name = drawPlayerName();
  const campus = campuses[campusId];
  return {
    name,
    campusId,
    department: pickRandom(campus.departments),
    avatar: characterData.namedAvatars[name] ?? pickRandom(characterData.avatars),
    motto: characterData.namedMottos[name] ?? pickRandom(characterData.mottos),
    livesInDorm: Math.random() < 0.65,
    hasScooter: Math.random() < 0.5,
    joinedCamp: false,
    stats: Object.fromEntries(Object.entries(characterData.stats).map(([key, { min, max, step }]) => {
      const value = min === max ? min : min + step * randomInt(0, (max - min) / step);
      return [key, value];
    }))
  };
}

function createGameState() {
  const player = createPlayer(DEFAULT_CAMPUS);
  return {
    player,
    // 複製入學數值，避免之後更新角色時一起改到比較基準。
    initialStats: { ...player.stats },
    history: [],
    semester: 1,
    finished: false,
    seenEventIds: new Set(),
    completedEvents: 0,
    event: null,
    upcomingEvent: null,
    answered: false
  };
}

// 只有確認入學才替換本局。無畫面模擬直接建立同一種新局。
function startGame(newGame) {
  if (!hasEventPools) return;
  state = newGame ?? createGameState();
  const fixedMotto = characterData.namedMottos[state.player.name];
  if (fixedMotto) state.player.motto = fixedMotto;
  resetGameView();
  enterSemester();
}

// 每答完一題就依最新狀態過濾，整輪遊戲都排除已經登場的事件。
function drawEvent() {
  // 題庫不足時略過空位，仍保留其餘題型。
  while (state.remainingPools.length) {
    const event = drawFromPool(state.remainingPools.shift());
    if (event) return event;
  }
  return null;
}

function drawFromPool(pool) {
  const { player, semester } = state;
  const availableEvents = pool.filter(event =>
    !state.seenEventIds.has(event.id) &&
    (!event.campus || event.campus === player.campusId) &&
    (!event.department || event.department === player.department.id) &&
    (!event.semesters || event.semesters.includes(semester)) &&
    (!event.condition || event.condition(player)) &&
    // 確保事件出現時，玩家負擔得起每個選項。
    (hasBlackCard(player) || event.choices.every(choice => (choice.outcomes ?? [choice]).every(
      outcome => outcome.effects.money == null || player.stats.money + outcome.effects.money >= 0)))
  );
  if (!availableEvents.length) return null;
  if (pool !== campusEvents) return pickRandom(availableEvents);
  let total = 0;
  const cumulative = availableEvents.map(event => {
    total += directEventIds.has(event.id) ? directEventWeight : 1;
    return total;
  });
  const ticket = Math.random() * total;
  return availableEvents[cumulative.findIndex(limit => ticket < limit)];
}

function semesterPools(hasAbs) {
  const pools = [basicEvents, campusEvents, hasAbs ? absEvents : campusEvents];
  for (let i = pools.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [pools[i], pools[j]] = [pools[j], pools[i]];
  }
  return pools;
}

function enterSemester() {
  state.completedEvents = 0;
  // 每學年只在上學期決定一次，下學期沿用同一個安排。
  if (state.semester % 2 === 1) state.absSemester = state.semester + randomInt(0, 1);
  state.remainingPools = semesterPools(state.semester === state.absSemester);
  const event = drawEvent();
  if (!event && state.semester === TOTAL_SEMESTERS) {
    finishGame();
    return;
  }
  showEvent(event);
  animateEntry(game, "semester-enter");
  semesterTitle.focus();
}

function showEvent(event) {
  state.event = event;
  state.upcomingEvent = null;
  state.answered = false;
  if (event) state.seenEventIds.add(event.id);
  renderEvent();
}

function semesterName(semester) {
  const year = years[Math.floor((semester - 1) / 2)];
  const term = semester % 2 === 1 ? "上" : "下";
  return year + term;
}

function drawOutcome(choice, random = Math.random) {
  if (!choice.outcomes) return choice;
  if (choice.outcomes.length < 2) return choice.outcomes[0];
  const roll = random() * 100;
  let total = 0;
  return choice.outcomes.find(outcome => (total += outcome.probability) > roll);
}

function chooseOption(choice) {
  if (!state || state.finished || state.answered || !state.event?.choices.includes(choice)) return;
  const outcome = drawOutcome(choice);
  if (!outcome) return;
  choice = { ...choice, ...outcome };
  state.answered = true;

  // 記下實際變動，避免碰到上限或下限時顯示錯誤的增減量。
  const blackCard = hasBlackCard(state.player);
  const changes = {};
  for (const [key, change] of Object.entries(choice.effects)) {
    if (blackCard && key === "money") {
      changes.money = 0;
      continue;
    }
    const before = state.player.stats[key];
    const after = key === "money"
      ? before + change
      : Math.min(100, Math.max(0, before + change));
    state.player.stats[key] = after;

    changes[key] = after - before;
  }

  // 歷史紀錄跨學期累計。先結算事件，再扣生活費，餘額最低為零。
  const eventNumber = state.history.length + 1;
  const livingCost = !blackCard && eventNumber % LIVING_COST_INTERVAL === 0 ? LIVING_COST : 0;
  if (!blackCard) state.player.stats.money = Math.max(0, state.player.stats.money - livingCost);
  state.history.push({
    livingCost,
    semester: state.semester,
    eventId: state.event.id,
    outcomeId: outcome.id,
    title: state.event.title,
    choice: choice.label,
    result: choice.result ?? choice.directEnding?.text ?? "",
    tag: choice.endingTag,
    effects: { ...choice.effects },
    changes
  });

  // 選項可以留下劇情條件，例如報名後才可能遇到宿營事件。
  Object.assign(state.player, choice.flags);
  state.completedEvents++;
  if (livingCost) showLivingCost(livingCost);
  const ending = resolveEnding(state.player.stats, { direct: outcome.directEnding, blackCard });
  if (ending) {
    finishGame(ending);
    return;
  }
  state.upcomingEvent = drawEvent();

  renderOutcome(choice, changes);
}

function finishGame(early) {
  state.finished = true;
  state.event = null;
  const ending = early ?? resolveEnding(state.player.stats, { graduation: true, blackCard: hasBlackCard(state.player) });
  state.early = Boolean(early);
  const firstUnlock = unlockEnding(ending);
  renderGraduation(ending, firstUnlock);
}

function advanceGame() {
  if (!state || state.finished || (state.event && !state.answered)) return;

  if (state.upcomingEvent) {
    showEvent(state.upcomingEvent);
    eventTitle.focus();
  } else if (state.semester === TOTAL_SEMESTERS) {
    // 最後一個事件和其他事件一樣，等玩家讀完並確認再結算。
    finishGame();
  } else {
    state.semester++;
    enterSemester();
  }
}

bindGameControls(hasEventPools);
