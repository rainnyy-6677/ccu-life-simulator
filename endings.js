const statKeys = { 體力: "energy", 學業: "academics", 社交: "social", 壓力: "stress", 金錢: "money" };
const surpriseRows = endingRows.filter(row => row.category === "驚喜結局");
const normalRow = endingRows.find(row => row.category === "普通結局");

// 僅在完成四年且沒有提前結局時抽一次。
function rollSurprise(random = Math.random) {
  return random() < 0.05;
}

const mitChance = 0.46;
function graduationPool(stats, random = Math.random) {
  return endingRows.filter(row => {
    if (!row.stat || row.stat === "金錢") return false;
    const value = stats[statKeys[row.stat]];
    const [min, max] = row.specific_range ?? (row.source_range === "0-20%" ? [0, 20] : [80, 100]);
    if (value < min || value > max || !Number.isFinite(value)) return false;
    return row.ending_id !== "END016" || random() < mitChance;
  });
}

function resolveEnding(stats, { direct, graduation = false, blackCard = false }, pick = pickRandom, surpriseRoll = rollSurprise) {
  const early = endingRows.filter(row => {
    // 學業只在畢業時判定，歸零後仍可透過後續事件恢復。
    if (!row.stat || row.stat === "學業" || (blackCard && row.stat === "金錢")) return false;
    const value = stats[statKeys[row.stat]];
    if (row.stat === "壓力") return value >= 100 && row.source_range === "80-100%";
    return value <= 0 && ["0-20%", "生活費歸零"].includes(row.source_range);
  });
  if (!early.length && !direct && !graduation) return null;
  if (direct && (!early.length || pick(["early", "direct"]) === "direct")) return direct;
  if (early.length) return pick(early);
  if (surpriseRoll()) return pick(surpriseRows);
  const pool = graduationPool(stats);
  return pool.length ? pick(pool) : normalRow;
}

const unlockKey = "ccu.endings.v3";
const unlocked = new Set();
function syncUnlocks() {
  try {
    const saved = JSON.parse(localStorage.getItem(unlockKey) || "[]");
    if (Array.isArray(saved)) saved.forEach(id => unlocked.add(id));
  } catch { /* 無法使用儲存空間時保留本頁紀錄。 */ }
}

function unlockEnding(row) {
  syncUnlocks();
  const first = !unlocked.has(row.ending_id);
  unlocked.add(row.ending_id);
  try { localStorage.setItem(unlockKey, JSON.stringify([...unlocked])); }
  catch { /* 私密模式仍可查看本次紀錄。 */ }
  return first;
}
