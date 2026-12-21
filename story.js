// 章節與學期共用同一個索引。文案只讀取狀態，不使用遊戲亂數。
const chapters = [
  {
    title: "初來乍到",
    story: "拖著行李走進中正的那天，你對這裡的一切都還不熟悉。從認識室友、尋找教室，到摸索民雄的生活方式，每一件小事都是新的體驗。至於未來四年會發生什麼，現在的你還無從得知。",
    quote: "不必急著找到方向，故事才剛剛開始。"
  },
  {
    title: "逐漸熟悉的日常",
    story: "經過一個學期，你對校園已經不再那麼陌生。曾經需要打開地圖才能找到的教室，如今也漸漸記住了位置。民雄的生活，正在從一段新鮮的體驗，慢慢變成你的日常。",
    quote: "那些曾經陌生的地方，正在成為生活的一部分。"
  },
  {
    title: "青春沒有標準答案",
    story: "新學期開始，鳳凰大道上又出現了一群拿著地圖的新生。不知不覺，你也成了別人口中的學長姐。少了一些初入大學時的不安，卻多了更多可以自己決定的事情。",
    quote: "青春沒有標準答案，每一次選擇都在塑造不同的自己。"
  },
  {
    title: "理想與現實的岔路",
    story: "系館的布告欄上貼著交換、實習與雙主修的資訊。大學生活即將過半，你開始有更多機會思考自己真正想要的是什麼。只是時間有限，有些事情終究得做出取捨。",
    quote: "選擇一條路的同時，也是在學習接受另一條路的錯過。"
  },
  {
    title: "成長的代價",
    story: "大三的生活逐漸有了不同的節奏。除了眼前的課業，你也不得不開始考慮更長遠的事情。如何在有限的時間、金錢與精力之間取得平衡，成了新的課題。",
    quote: "成長不是什麼都能做到，而是學會為自己的選擇負責。"
  },
  {
    title: "未來開始倒數",
    story: "民雄車站的月台上，有人背單字，有人修改履歷。隨著大四逐漸接近，畢業後的生活也不再只是遙遠的想像。無論是否已經找到方向，你都還有時間為下一站做準備。",
    quote: "不必和別人走向同一個地方，找到自己的方向就好。"
  },
  {
    title: "離別之前",
    story: "第四年的第一個學期開始了。校園裡依然有人趕著上課，也有人忙著準備畢業後的生活。那些曾經覺得理所當然的日常，如今似乎多了一些值得留意的理由。",
    quote: "有些平凡的日子，直到快要結束時，才發現它們值得珍惜。"
  },
  {
    title: "最後的青春篇章",
    story: "寧靜湖邊的風依舊，校門外的鳳梨田也沒有太大的改變。四年前，你帶著行李來到這裡；如今，大學生活已經走到了最後一個學期。至於這段故事會如何收尾，還有最後幾頁等著你書寫。",
    quote: "故事還沒有結束，最後一頁依然由你決定。"
  }
];

function chapterNumber(term) {
  return "CHAPTER " + String(term).padStart(2, "0");
}

function chapterTitle(term) {
  return semesterName(term) + "：" + chapters[term - 1].title;
}

// 備用的角色狀態文案。與學期固定語錄分開，不在章節視窗顯示。
function chapterNotes(stats, term, history) {
  const { energy, stress, academics, social, money } = stats;
  const notes = [];
  if (money < LIVING_COST) notes.push("錢包裡的錢連下一筆生活費都不夠。民雄的宵夜先等一等，得想想怎麼補上這個缺口。");
  else if (money < 3 * LIVING_COST) notes.push("打開錢包，心算了一下還能撐幾次扣款。連加不加蛋，都值得開一場預算會議。");
  if (energy <= 25) notes.push("光是想到要爬系館的樓梯，腿就先投了反對票。行事曆上最該保留的，大概是補眠時間。");
  if (stress >= 75) notes.push("連寧靜湖都沒辦法讓腦袋安靜下來。今天的待辦清單，先劃掉一件也好。");
  if (academics <= 25) notes.push("課本上的字一個個都認得，連起來就很陌生。也許該和圖書館重新認識一下。");
  if (social <= 25) notes.push("在民雄吃一人份的晚餐很自在。只是偶爾，也想有個人能幫忙一起湊外送免運。");
  if (notes.length) return notes.slice(0, 2);

  const strengths = [
    [academics, "課業算是站穩了。哪天有人傳來一句「在嗎」，下一張圖八成是作業。"],
    [energy, "腳步還輕快得很。今天從校門口一路走上坡，說不定還能贏過一台快沒電的電動車。"],
    [social, "最近最難排的好像不是課表，是哪一餐要跟誰吃。"],
    [100 - stress, "心裡還有空位。趁民雄的晚風正好，慢慢繞一圈寧靜湖也不錯。"]
  ];
  const [score, line] = strengths.sort((a,b) => b[0] - a[0])[0];
  if (score >= 75) return [line];
  if (money >= 12000) return ["錢包難得有點厚度。要先存起來，還是給心心念念的那頓大餐一個機會？"];
  const previous = history.filter(h => h.semester === term - 1);
  const balance = previous.reduce((sum,h) => sum + (h.changes?.money ?? 0), 0);
  if (balance > 0) return [`上學期的選擇讓你多賺了 ${moneyText(balance)}，還沒算生活費。民雄的宵夜攤又有希望了。`];
  if (balance < 0) return [`翻開上學期的帳本，光是生活費以外的淨支出就有 ${moneyText(-balance)}。新的一頁先從記帳開始？`];
  return [term === 1 ? "入學的生活費還好好躺在口袋裡。第一筆會花在哪裡呢？" :
    "目前的日子還算平穩，課表和錢包都留了一點餘裕。這學期想把空白留給什麼？"];
}

function completedChapters(run) {
  return run.semester - Number(run.early);
}

// 回顧中段實際變化最大的一次選擇，排除首尾，避免重複引述。
function turningPoint(history) {
  const effects = {
    academics: ["課業往前跨了一步", "課業碰上了麻煩"],
    energy: ["你恢復了不少體力", "你累得夠嗆"],
    social: ["人際關係有了進展", "和人相處變得有點吃力"],
    stress: ["肩上的壓力重了不少", "肩上的壓力輕了不少"]
  };
  let text = "", largest = 0;
  for (const h of history.slice(1,-1)) {
    for (const [key, phrases] of Object.entries(effects)) {
      const change = h.changes?.[key];
      if (Math.abs(change) > largest) {
        largest = Math.abs(change);
        text = `${semesterName(h.semester)}的那一頁，寫著「${h.choice}」。那一次，${phrases[change > 0 ? 0 : 1]}。`;
      }
    }
  }
  return text;
}

function epilogueLines(run, status) {
  const { player, history, initialStats, semester, early } = run;
  const first = history[0], last = history.at(-1);
  const arrival = `那年的你｜拖著行李箱來到民雄，帶著家人給的 ${hasBlackCard(player) ? moneyText(initialStats.money, player) : moneyText(initialStats.money) + " 生活費"}，成了中正大學${player.department.name}的新生。`;

  const memories = [];
  if (first && first !== last) memories.push(`你第一次做選擇時，選了「${first.choice}」。`);
  const turn = turningPoint(history);
  if (turn) memories.push(turn);
  if (last) {
    const when = semesterName(last.semester);
    memories.push(first === last
      ? `${when}，你只做了一次選擇：「${last.choice}」。`
      : `${when}，你最後選了「${last.choice}」。`);
  }
  const journey = "這段時間的你｜" + (memories.join("") || "你的故事書裡還沒有留下選擇紀錄。");

  let present;
  if (early) {
    present = status === "退學（提前結局）"
      ? `你在${semesterName(semester)}退學，提早結束了在中正的學業。`
      : `你的中正生活在${semesterName(semester)}提前結束了。故事就寫到這裡。`;
  } else if (status === "延畢") {
    present = "大四下結束了，你還沒達到畢業要求。接下來，你得多留一段時間，把學業完成。";
  } else if (status === "退學") {
    present = "到了大四下，你退學了。接下來要繼續念書，還是先做別的打算，由你決定。";
  } else {
    present = "你順利畢業了。再想起當年拖著行李箱走進校門的那一天，這次換你決定下一站要去哪裡。";
  }
  return [arrival, journey, "現在的你｜" + present];
}