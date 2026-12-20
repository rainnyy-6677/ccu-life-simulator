const eventCatalog = [
  {
    "id": "ACA001",
    "title": "選課大戰",
    "category": "study",
    "description": "通識學分乞丐，開學瘋狂跑加簽，然後選到一堆超雷，超硬又超麻煩又不甜的課",
    "rarity": "待定",
    "memo": "中正大學選課問題網址https://oaa.ccu.edu.tw/p/406-1004-13592,r1880.php?Lang=zh-tw",
    "campus": "ccu",
    "question": "要選課了，辛辛苦苦排了一堆通識課，結果都沒中?",
    "choices": [
      {
        "id": "A",
        "label": "印加簽單，開學第一週跑狂跑加簽",
        "outcomes": [
          {
            "id": "A1",
            "result": "沒加簽上",
            "probability": 50.0,
            "effects": {
              "academics": -15.0,
              "energy": -15.0
            }
          },
          {
            "id": "A2",
            "result": "加簽上",
            "probability": 50.0,
            "effects": {
              "academics": 15.0,
              "energy": -15.0
            }
          }
        ],
        "raw": [
          "結果 ID：A1\n結果描述：沒加簽上\n機率：50%\n\n結果 ID：A2\n結果描述：加簽上\n機率：50%",
          "A1: -15\nA2: +15",
          -15.0,
          null,
          null,
          null,
          null
        ],
        "line": 2
      },
      {
        "id": "B",
        "label": "毅然決然去選硬課",
        "outcomes": [
          {
            "id": "B",
            "result": "恭喜你選上超硬的課，有學分了!但準備期中被搞",
            "probability": 100,
            "effects": {
              "academics": 10.0,
              "energy": -20.0
            }
          }
        ],
        "raw": [
          "恭喜你選上超硬的課，有學分了!但準備期中被搞",
          10.0,
          -20.0,
          null,
          null,
          null,
          null
        ],
        "line": 3
      },
      {
        "id": "C",
        "label": "開始思考只修麻將學分會不會畢業",
        "outcomes": [
          {
            "id": "C1",
            "result": "恭喜你度過了愉快的一年!\n\n靠麻將賺大錢",
            "probability": 50.0,
            "effects": {
              "social": 10.0,
              "stress": -10.0
            }
          },
          {
            "id": "C2",
            "result": "恭喜你度過了愉快的一年!\n\n賠死",
            "probability": 50.0,
            "effects": {
              "social": 10.0,
              "stress": -10.0
            }
          }
        ],
        "raw": [
          "恭喜你度過了愉快的一年!\n\n結果 ID：C1\n結果描述：靠麻將賺大錢\n機率：50%\n\n結果 ID：C2\n結果描述：賠死\n機率：50%",
          null,
          null,
          10.0,
          -10.0,
          null,
          null
        ],
        "line": 4
      },
      {
        "id": "D",
        "label": "先去睡一覺，明天的事情天再說",
        "outcomes": [
          {
            "id": "D",
            "result": "恭喜你睡了一晚好覺! 超爽",
            "probability": 100,
            "effects": {
              "stress": -10.0
            }
          }
        ],
        "raw": [
          "恭喜你睡了一晚好覺! 超爽",
          null,
          null,
          null,
          -10.0,
          null,
          null
        ],
        "line": 5
      }
    ],
    "issues": []
  },
  {
    "id": "TRA001",
    "title": "電動車沒電",
    "category": "transport",
    "description": "走20分鐘的路去上課，然後太陽超大，還要爬坡",
    "rarity": "待定",
    "memo": "記得時刻檢查電動車電量",
    "campus": "ccu",
    "question": "昨晚在91唱歌唱太嗨，忘記充電動車，結果隔天電動車沒電，你打算...",
    "choices": [
      {
        "id": "A",
        "label": "算了，不翹課怎麼叫大學生呢，繼續睡",
        "outcomes": [
          {
            "id": "A",
            "result": "哈老師今天點這學期的唯一一次名",
            "probability": 100,
            "effects": {
              "academics": -5.0,
              "energy": 10.0,
              "stress": 5.0
            }
          }
        ],
        "raw": [
          "哈老師今天點這學期的唯一一次名",
          -5.0,
          "=10",
          null,
          "=5",
          null,
          null
        ],
        "line": 6
      },
      {
        "id": "B",
        "label": "我超乖，怎麼可以翹課!狂奔去教室",
        "outcomes": [
          {
            "id": "B",
            "result": "結果你還是遲到，而且又累又渴快熱死",
            "probability": 100,
            "effects": {
              "academics": 5.0,
              "energy": -15.0,
              "stress": 5.0
            }
          }
        ],
        "raw": [
          "結果你還是遲到，而且又累又渴快熱死",
          "=5",
          -15.0,
          null,
          "=5",
          null,
          null
        ],
        "line": 7
      },
      {
        "id": "C",
        "label": "call out 朋友來救我😘",
        "outcomes": [
          {
            "id": "C1",
            "result": "沒朋友call不到",
            "probability": 50.0,
            "effects": {
              "stress": 15.0
            }
          },
          {
            "id": "C2",
            "result": "朋友狂奔來找你，但他也遲到了，所以爆打你一頓",
            "probability": 50.0,
            "effects": {
              "social": -20.0
            }
          }
        ],
        "raw": [
          "結果 ID：C1\n結果描述：沒朋友call不到\n機率：50%\n\n結果 ID：C2\n結果描述：朋友狂奔來找你，但他也遲到了，所以爆打你一頓\n機率：50%",
          null,
          null,
          "C2-20",
          "C1+15",
          null,
          null
        ],
        "line": 8
      },
      {
        "id": "D",
        "label": "都遲到了先去買早餐😊",
        "outcomes": [
          {
            "id": "D",
            "result": "123好ㄘ",
            "probability": 100,
            "effects": {
              "academics": -10.0,
              "energy": 15.0
            }
          }
        ],
        "raw": [
          "123好ㄘ",
          -10.0,
          15.0,
          null,
          null,
          null,
          null
        ],
        "line": 9
      }
    ],
    "issues": []
  },
  {
    "id": "TRA002",
    "title": "公車一小時一班",
    "category": "transport",
    "description": "錯過公車，還要再等一小時，然後禮拜五還要排超長的隊回家，人公車上還要人擠人，然後遇到連假根本痛苦。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "公車一小時一班，你到公車站發現公車剛好開走，你選擇...",
    "choices": [
      {
        "id": "A",
        "label": "哈怎樣我錢多，搭UBER",
        "outcomes": [
          {
            "id": "A",
            "result": "爽爛，計程車司機跟你大聊年輕經歷",
            "probability": 100,
            "effects": {
              "social": 10.0
            }
          }
        ],
        "raw": [
          "爽爛，計程車司機跟你大聊年輕經歷",
          null,
          null,
          10.0,
          null,
          null,
          null
        ],
        "line": 10
      },
      {
        "id": "B",
        "label": "破中正，繼續等",
        "outcomes": [
          {
            "id": "B1",
            "result": "滑了一個小時的手機，脖子超酸但還是等到了公車",
            "probability": 50.0,
            "effects": {
              "energy": -10.0,
              "stress": 15.0
            }
          },
          {
            "id": "B2",
            "result": "發現站錯站，強制搭UBER",
            "probability": 50.0,
            "effects": {
              "energy": -15.0,
              "stress": 15.0
            }
          }
        ],
        "raw": [
          "結果 ID：B1\n結果描述：滑了一個小時的手機，脖子超酸但還是等到了公車\n機率：50%\n\n結果 ID：B2\n結果描述：發現站錯站，強制搭UBER\n機率：50%",
          null,
          "B1: -10\nB2: -15",
          null,
          15.0,
          null,
          null
        ],
        "line": 11
      },
      {
        "id": "C",
        "label": "展現友誼的時刻，把同學當UBER",
        "outcomes": [
          {
            "id": "C",
            "result": "之後同學會一直叫你請客",
            "probability": 100,
            "effects": {
              "social": 5.0
            }
          }
        ],
        "raw": [
          "之後同學會一直叫你請客",
          null,
          null,
          "=5",
          null,
          null,
          null
        ],
        "line": 12
      },
      {
        "id": "D",
        "label": "騎電腳下山，自己奔赴火車站",
        "outcomes": [
          {
            "id": "D",
            "result": "與命運對抗，有可能遇到危險",
            "probability": 100,
            "effects": {
              "energy": -10.0
            }
          }
        ],
        "raw": [
          "與命運對抗，有可能遇到危險",
          null,
          -10.0,
          null,
          null,
          null,
          null
        ],
        "line": 13
      }
    ],
    "issues": []
  },
  {
    "id": "TRA003",
    "title": "去上課的路上，遇到電動車三貼猴子",
    "category": "transport",
    "description": "我以為這裡是中正不是中山大學",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "去上課的路上，遇到電動車三貼猴子",
    "choices": [
      {
        "id": "A",
        "label": "偷臭超大聲: 我以為這裡是中正不是中山大學",
        "outcomes": [
          {
            "id": "A",
            "result": "對方要跟你尬車",
            "probability": 100,
            "effects": {
              "energy": -10.0,
              "social": 5.0,
              "stress": -5.0
            }
          }
        ],
        "raw": [
          "對方要跟你尬車",
          null,
          -10.0,
          5.0,
          -5.0,
          null,
          null
        ],
        "line": 14
      },
      {
        "id": "B",
        "label": "我也要加1",
        "outcomes": [
          {
            "id": "B",
            "result": "坐前面籃子，體驗四貼後的翻車大禮包",
            "probability": 100,
            "effects": {}
          }
        ],
        "raw": [
          "坐前面籃子，體驗四貼後的翻車大禮包",
          null,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 15
      },
      {
        "id": "C",
        "label": "覺得有料，當天回去跟同學嘗試",
        "outcomes": [
          {
            "id": "C",
            "result": "乾摔死，甩尾翻車",
            "probability": 100,
            "effects": {}
          }
        ],
        "raw": [
          "乾摔死，甩尾翻車",
          null,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 16
      }
    ],
    "issues": [
      "B 五項數值全空",
      "C 五項數值全空"
    ]
  },
  {
    "id": "TRA004",
    "title": "摔車",
    "category": "transport",
    "description": "很趕著要去點名，結果直接被三寶搞到大摔車，只能去大林慈濟",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "趕課的路上，被三寶撞到不小心摔車",
    "choices": [
      {
        "id": "A",
        "label": "去大林慈濟",
        "outcomes": [
          {
            "id": "A",
            "result": "去急診等很久才輪到你，還花一堆錢",
            "probability": 100,
            "effects": {
              "energy": -10.0,
              "stress": 10.0
            }
          }
        ],
        "raw": [
          "去急診等很久才輪到你，還花一堆錢",
          null,
          -10.0,
          null,
          "=10",
          null,
          null
        ],
        "line": 17
      },
      {
        "id": "B",
        "label": "耶!終於有機會名正言順翹課了!",
        "outcomes": [
          {
            "id": "B",
            "result": "心無負擔的爽睡一天",
            "probability": 100,
            "effects": {
              "energy": 10.0,
              "stress": -10.0
            }
          }
        ],
        "raw": [
          "心無負擔的爽睡一天",
          null,
          "=10",
          null,
          -10.0,
          null,
          null
        ],
        "line": 18
      },
      {
        "id": "C",
        "label": "好巧我也是三寶",
        "outcomes": [
          {
            "id": "C",
            "result": "你贏得了三寶比賽，但被發到脆上公審",
            "probability": 100,
            "effects": {
              "social": -20.0
            }
          }
        ],
        "raw": [
          "你贏得了三寶比賽，但被發到脆上公審",
          null,
          null,
          -20.0,
          null,
          null,
          null
        ],
        "line": 19
      },
      {
        "id": "D",
        "label": "心理os:乾~%$#@，甚麼時候禁電腳",
        "outcomes": [
          {
            "id": "D",
            "result": "發脆公審，引發熱烈關注",
            "probability": 100,
            "effects": {
              "social": 20.0,
              "stress": 15.0
            }
          }
        ],
        "raw": [
          "發脆公審，引發熱烈關注",
          null,
          null,
          "=20",
          15.0,
          null,
          null
        ],
        "line": 20
      }
    ],
    "issues": []
  },
  {
    "id": "TRA005",
    "title": "車證",
    "category": "transport",
    "description": "被少正(中正校長)抓車證，沒辦車證在校門口被警衛攔截，被強制補辦(辦一張50元)，差評",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "沒辦車證，被少正攔截",
    "choices": [
      {
        "id": "A",
        "label": "幹🙄這點錢都要賺",
        "outcomes": [
          {
            "id": "A",
            "result": "還是辦了車證",
            "probability": 100,
            "effects": {
              "social": 20.0
            }
          }
        ],
        "raw": [
          "還是辦了車證",
          null,
          null,
          20.0,
          null,
          null,
          null
        ],
        "line": 21
      },
      {
        "id": "B",
        "label": "問一下辦完可不可以抵一學分",
        "outcomes": [
          {
            "id": "B",
            "result": "哈哈，怎麼可能，做什麼美夢，再吵繳一百",
            "probability": 100,
            "effects": {
              "academics": -10.0
            }
          }
        ],
        "raw": [
          "哈哈，怎麼可能，做什麼美夢，再吵繳一百",
          -10.0,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 22
      },
      {
        "id": "C",
        "label": "「校長親自關心我的車，好暈。」開始腦補偶像劇。",
        "outcomes": [
          {
            "id": "C",
            "result": "聽到要50元後，直接下船，解掉",
            "probability": 100,
            "effects": {
              "stress": 20.0,
              "money": -50.0
            }
          }
        ],
        "raw": [
          "聽到要50元後，直接下船，解掉",
          null,
          null,
          null,
          "=20",
          -50.0,
          null
        ],
        "line": 23
      },
      {
        "id": "D",
        "label": "乖乖繳交50元",
        "outcomes": [
          {
            "id": "D",
            "result": "本來月底就沒錢，媽的還被罰，只能每天去白嫖免費鳳梨酥",
            "probability": 100,
            "effects": {
              "stress": 15.0
            }
          }
        ],
        "raw": [
          "本來月底就沒錢，媽的還被罰，只能每天去白嫖免費鳳梨酥",
          null,
          null,
          null,
          15.0,
          null,
          null
        ],
        "line": 24
      }
    ],
    "issues": []
  },
  {
    "id": "DOR001",
    "title": "雷室友",
    "category": "housing",
    "description": "不尊重睡眠，垃圾不倒，地板不清，晚回來就算了，腳步聲不放輕，刷牙拿出廁所刷，整間宿舍都他的聲音，還會打呼，做什麼都很大聲",
    "rarity": "待定",
    "memo": "國立中正大學學士班宿舍管理要點https://studentlife.ccu.edu.tw/var/file/34/1034/img/1116/900886791.pdf",
    "campus": "ccu",
    "question": "遇到雷室友，不尊重睡眠，垃圾不倒，地板不清，晚回來就算了，腳步聲不放輕，刷牙拿出廁所刷，整間宿舍都他的聲音，還會打呼，做什麼都很大聲，這時你會?",
    "choices": [
      {
        "id": "A",
        "label": "好好溝通，跟他講道理，希望他可以改進",
        "outcomes": [
          {
            "id": "A",
            "result": "你覺得他有可能改嗎，如果有可能他就不是雷室友了",
            "probability": 100,
            "effects": {
              "stress": 30.0
            }
          }
        ],
        "raw": [
          "你覺得他有可能改嗎，如果有可能他就不是雷室友了",
          null,
          null,
          null,
          30.0,
          null,
          null
        ],
        "line": 25
      },
      {
        "id": "B",
        "label": "來釘勾ㄍㄧ阿，誰贏聽誰的",
        "outcomes": [
          {
            "id": "B",
            "result": "兩敗俱傷，還被宿館退宿",
            "probability": 100,
            "effects": {
              "academics": -10.0,
              "energy": -10.0,
              "social": -20.0,
              "stress": 20.0
            }
          }
        ],
        "raw": [
          "兩敗俱傷，還被宿館退宿",
          -10.0,
          -10.0,
          -20.0,
          20.0,
          null,
          null
        ],
        "line": 26
      },
      {
        "id": "C",
        "label": "放著不管，想說反正就一年",
        "outcomes": [
          {
            "id": "C",
            "result": "對方更加得寸進尺，邀請蟑螂朋友來打麻將",
            "probability": 100,
            "effects": {
              "academics": -20.0,
              "energy": -20.0,
              "social": -20.0,
              "stress": 20.0
            }
          }
        ],
        "raw": [
          "對方更加得寸進尺，邀請蟑螂朋友來打麻將",
          -20.0,
          -20.0,
          -20.0,
          20.0,
          null,
          null
        ],
        "line": 27
      },
      {
        "id": "D",
        "label": "決定去找小新拜師學藝，它睡哪我睡哪",
        "outcomes": [
          {
            "id": "D",
            "result": "恭喜你出師了，整個中正地板都是你家，很多人來你家作客",
            "probability": 100,
            "effects": {
              "academics": 10.0,
              "energy": -20.0,
              "social": 25.0,
              "stress": -20.0
            }
          }
        ],
        "raw": [
          "恭喜你出師了，整個中正地板都是你家，很多人來你家作客",
          "=10",
          -20.0,
          25.0,
          -20.0,
          null,
          null
        ],
        "line": 28
      }
    ],
    "issues": []
  },
  {
    "id": "DOR002",
    "title": "B棟凌晨一點斷網",
    "category": "housing",
    "description": "打牌位晉級賽打到一半被斷網，我以為我是大學生不是高中生。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "打排位晉級賽打到一半被斷網，這時你想要？",
    "choices": [
      {
        "id": "A",
        "label": "我以為我是大學生不是高中生，聯自己手機的破網路繼續玩。",
        "outcomes": [
          {
            "id": "A",
            "result": "玩到可以去看日出",
            "probability": 100,
            "effects": {
              "academics": -30.0,
              "energy": -20.0,
              "social": 20.0,
              "stress": -10.0
            }
          }
        ],
        "raw": [
          "玩到可以去看日出",
          -30.0,
          -20.0,
          20.0,
          -10.0,
          null,
          null
        ],
        "line": 29
      },
      {
        "id": "B",
        "label": "大崩潰，崩潰到裸奔校園一圈",
        "outcomes": [
          {
            "id": "B",
            "result": "被發到脆上，你紅了",
            "probability": 100,
            "effects": {
              "energy": 15.0,
              "social": 15.0,
              "stress": -20.0
            }
          }
        ],
        "raw": [
          "被發到脆上，你紅了",
          null,
          15.0,
          "=15",
          -20.0,
          null,
          null
        ],
        "line": 30
      },
      {
        "id": "C",
        "label": "直接去睡",
        "outcomes": [
          {
            "id": "C",
            "result": "隔天發現遊戲帳號被檢舉",
            "probability": 100,
            "effects": {
              "energy": 20.0,
              "social": -20.0
            }
          }
        ],
        "raw": [
          "隔天發現遊戲帳號被檢舉",
          null,
          20.0,
          -20.0,
          null,
          null,
          null
        ],
        "line": 31
      },
      {
        "id": "D",
        "label": "分科生沒人權，繳一樣的錢還要被斷網",
        "outcomes": [
          {
            "id": "D",
            "result": "偷別棟的網路繼續玩",
            "probability": 100,
            "effects": {
              "stress": -10.0
            }
          }
        ],
        "raw": [
          "偷別棟的網路繼續玩",
          null,
          null,
          null,
          -10.0,
          null,
          null
        ],
        "line": 32
      }
    ],
    "issues": []
  },
  {
    "id": "DOR003",
    "title": "宿舍有雞屎味",
    "category": "housing",
    "description": "別人的大學宿舍有青春的氣息，你的宿舍只有雞屎的氣息。早上臭、晚上臭，開窗臭、關窗悶，空氣清淨機都想直接離職。原本以為上大學是來學習知識的，沒想到第一堂課竟然是如何在雞屎味中生存。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "某天回宿舍聞到陣陣濃郁的雞屎味，你會?",
    "choices": [
      {
        "id": "A",
        "label": "深吸一口氣：「啊，是中正的味道。」",
        "outcomes": [
          {
            "id": "A",
            "result": "雖然很臭，但雞屎使身體變健康",
            "probability": 100,
            "effects": {
              "energy": 10.0,
              "stress": 10.0
            }
          }
        ],
        "raw": [
          "雖然很臭，但雞屎使身體變健康",
          null,
          10.0,
          null,
          10.0,
          null,
          null
        ],
        "line": 33
      },
      {
        "id": "B",
        "label": "打電話給媽媽：「媽，我想回家，這裡連空氣都在霸凌我。」",
        "outcomes": [
          {
            "id": "B",
            "result": "你媽覺得你有病，轉1000元叫你去看醫生",
            "probability": 100,
            "effects": {
              "energy": 10.0,
              "stress": -10.0
            }
          }
        ],
        "raw": [
          "你媽覺得你有病，轉1000元叫你去看醫生",
          null,
          10.0,
          null,
          -10.0,
          null,
          null
        ],
        "line": 34
      },
      {
        "id": "C",
        "label": "開始研究這個味道能不能做成中正限定香水，說不定可以賺錢。",
        "outcomes": [
          {
            "id": "C",
            "result": "有個神秘人花重金買下了你的特製香水，你賺到了",
            "probability": 100,
            "effects": {
              "stress": -20.0,
              "money": 100000.0
            }
          }
        ],
        "raw": [
          "有個神秘人花重金買下了你的特製香水，你賺到了",
          null,
          null,
          null,
          -20.0,
          100000.0,
          null
        ],
        "line": 35
      },
      {
        "id": "D",
        "label": "覺得很香",
        "outcomes": [
          {
            "id": "D",
            "result": "那你很適合去種田了",
            "probability": 100,
            "effects": {
              "stress": -10.0
            }
          }
        ],
        "raw": [
          "那你很適合去種田了",
          null,
          null,
          null,
          -10.0,
          null,
          null
        ],
        "line": 36
      }
    ],
    "issues": []
  },
  {
    "id": "FOD001",
    "title": "半夜吃滷味",
    "category": "food",
    "description": "很便宜又很爽，我愛豪記",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/MMKLP1RfpXPJfhWz7",
    "campus": "ccu",
    "question": "半夜超餓，跑去吃滷味",
    "choices": [
      {
        "id": "A",
        "label": "吃豪記",
        "outcomes": [
          {
            "id": "A",
            "result": "路上偶遇朋友，他很傷心，因為你不揪他",
            "probability": 100,
            "effects": {
              "social": -10.0,
              "stress": 5.0,
              "money": -200.0
            }
          }
        ],
        "raw": [
          "路上偶遇朋友，他很傷心，因為你不揪他",
          null,
          null,
          -10.0,
          "=5",
          -200.0,
          null
        ],
        "line": 37
      },
      {
        "id": "B",
        "label": "吃王仔",
        "outcomes": [
          {
            "id": "B1",
            "result": "不想花錢，旁邊的陌生人給了你名片去玩魷魚遊戲結果 \n你贏得了最終獎金",
            "probability": 50.0,
            "effects": {
              "stress": -10.0,
              "money": 1124000000.0
            },
            "directEnding": {
              "ending_id": "FOD001-B1",
              "text": "恭喜你成為了富豪，擁有花不完的錢，但有為人不知的秘密在等著你..."
            }
          },
          {
            "id": "B2",
            "result": "不想花錢，旁邊的陌生人給了你名片去玩魷魚遊戲結果 \n你聰明的拒絕了，但錢包君瘦了",
            "probability": 50.0,
            "effects": {
              "social": -10.0,
              "stress": 5.0,
              "money": -200.0
            }
          }
        ],
        "raw": [
          "不想花錢，旁邊的陌生人給了你名片去玩魷魚遊戲結果 \n結果 ID：B1\n結果描述：你贏得了最終獎金\n機率：50%\n\n結果 ID：B2\n結果描述：你聰明的拒絕了，但錢包君瘦了\n機率：50%",
          null,
          null,
          "B2: -10",
          "B1: -10\nB2: 5",
          "B1: 1124000000\nB2: -200",
          "B1:恭喜你成為了富豪，擁有花不完的錢，但有為人不知的秘密在等著你..."
        ],
        "line": 38
      },
      {
        "id": "C",
        "label": "吃魯都香",
        "outcomes": [
          {
            "id": "C",
            "result": "被狗狗萌到",
            "probability": 100,
            "effects": {
              "social": -10.0,
              "stress": 5.0,
              "money": -200.0
            }
          }
        ],
        "raw": [
          "被狗狗萌到",
          null,
          null,
          -10.0,
          5.0,
          -200.0,
          null
        ],
        "line": 39
      },
      {
        "id": "D",
        "label": "吃十畝田",
        "outcomes": [],
        "raw": [
          null,
          null,
          null,
          -10.0,
          5.0,
          -200.0,
          null
        ],
        "line": 40
      }
    ],
    "issues": [
      "D 缺結果"
    ]
  },
  {
    "id": "FOD002",
    "title": "騎下山買五十嵐",
    "category": "food",
    "description": null,
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "五十嵐癮突然發作，但你人被困在中正，這時你會?",
    "choices": [
      {
        "id": "A",
        "label": "騎機車下去買",
        "outcomes": [],
        "raw": [
          null,
          null,
          -10.0,
          null,
          null,
          -50.0,
          null
        ],
        "line": 41
      },
      {
        "id": "B",
        "label": "叫Uber",
        "outcomes": [],
        "raw": [
          null,
          null,
          null,
          null,
          null,
          -250.0,
          null
        ],
        "line": 42
      },
      {
        "id": "C",
        "label": "騎破電動車下去買",
        "outcomes": [
          {
            "id": "C",
            "result": "騎到一半沒電，還要把它扛回中正，心想這破學校誰愛念誰念，我要退學",
            "probability": 100,
            "effects": {
              "stress": 10.0,
              "money": -50.0
            }
          }
        ],
        "raw": [
          "騎到一半沒電，還要把它扛回中正，心想這破學校誰愛念誰念，我要退學",
          null,
          null,
          null,
          "=10",
          -50.0,
          null
        ],
        "line": 43
      },
      {
        "id": "D",
        "label": "請有去民雄的朋友幫忙買",
        "outcomes": [
          {
            "id": "D",
            "result": "結果朋友只買了自己的，還在你面前喝給你看",
            "probability": 100,
            "effects": {
              "social": -20.0,
              "stress": 20.0
            }
          }
        ],
        "raw": [
          "結果朋友只買了自己的，還在你面前喝給你看",
          null,
          null,
          -20.0,
          "=20",
          null,
          null
        ],
        "line": 44
      }
    ],
    "issues": [
      "標題重複或基本資料不完整",
      "A 缺結果",
      "B 缺結果"
    ]
  },
  {
    "id": "SOC001",
    "title": "宿營流感危機",
    "category": "social",
    "description": "群聚感染，幾乎一半的人都得流感，那個禮拜的限動，大家都在看醫生，根本災難",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "聽說宿營可以脫單，而且不去會後悔一輩子，這時你會?",
    "choices": [
      {
        "id": "A",
        "label": "去!哪次不去",
        "outcomes": [
          {
            "id": "A1",
            "result": "發現去完你還是一個新朋友都沒有，甚至認不出自己的小組員",
            "probability": 25.0,
            "effects": {
              "energy": -20.0,
              "social": -20.0,
              "stress": 20.0,
              "money": -2500.0
            }
          },
          {
            "id": "A2",
            "result": "恭喜你🥳確診A流，在宿舍躺了一個禮拜還沒好，真是可喜可賀👏",
            "probability": 40.0,
            "effects": {
              "energy": -20.0,
              "social": -20.0,
              "stress": 20.0,
              "money": -2500.0
            }
          },
          {
            "id": "A3",
            "result": "認識很多朋友，天天出去嗨",
            "probability": 20.0,
            "effects": {
              "social": 20.0
            }
          },
          {
            "id": "A4",
            "result": "恭喜你觀賞到學長的法式舌吻，他們結婚的時候記得來🥰",
            "probability": 15.0,
            "effects": {
              "energy": -30.0,
              "stress": 30.0,
              "money": -2500.0
            }
          }
        ],
        "raw": [
          "結果 ID：A1\n結果描述：發現去完你還是一個新朋友都沒有，甚至認不出自己的小組員\n機率：25%\n\n結果 ID：A2\n結果描述：恭喜你🥳確診A流，在宿舍躺了一個禮拜還沒好，真是可喜可賀👏\n機率：40%\n\n結果 ID：A3\n結果描述：認識很多朋友，天天出去嗨\n機率：20%\n\n結果 ID：A4\n結果描述：恭喜你觀賞到學長的法式舌吻，他們結婚的時候記得來🥰\n機率：15%",
          null,
          "A1: -20\nA2: -20\nA4: -30",
          "A1: -20\nA2: -20\nA3: +20",
          "A1: +20\nA2: +20\nA4: +30",
          "A1:-2500\nA2:-2500\nA4:-2500\n",
          null
        ],
        "line": 45
      },
      {
        "id": "B",
        "label": "不了不了，我獨美",
        "outcomes": [
          {
            "id": "B",
            "result": "你發現他們去了宿營也還是沒脫單",
            "probability": 100,
            "effects": {
              "stress": -10.0
            }
          }
        ],
        "raw": [
          "你發現他們去了宿營也還是沒脫單",
          null,
          null,
          null,
          -10.0,
          null,
          null
        ],
        "line": 46
      }
    ],
    "issues": []
  },
  {
    "id": "CAM001",
    "title": "噴水池突襲",
    "category": "campus",
    "description": "原來噴水池還有攻擊人這個功能，學到了，中正大學拉完，然後晚上還有霓虹燈色的燈，超醜。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "去上通識課的路上，被噴水池攻擊",
    "choices": [
      {
        "id": "A",
        "label": "拚命狂躲",
        "outcomes": [
          {
            "id": "A",
            "result": "結果你還是被噴到了，哈哈哈小丑🤡但你不是一個人",
            "probability": 100,
            "effects": {
              "energy": -10.0,
              "stress": 30.0
            }
          }
        ],
        "raw": [
          "結果你還是被噴到了，哈哈哈小丑🤡但你不是一個人",
          null,
          -10.0,
          null,
          "=30",
          null,
          null
        ],
        "line": 47
      },
      {
        "id": "B",
        "label": "勇者直接騎過去",
        "outcomes": [
          {
            "id": "B",
            "result": "如果是欣梅爾一定會這樣做的，恭喜擁有免費的保濕噴霧",
            "probability": 100,
            "effects": {
              "stress": 30.0
            }
          }
        ],
        "raw": [
          "如果是欣梅爾一定會這樣做的，恭喜擁有免費的保濕噴霧",
          null,
          null,
          null,
          30.0,
          null,
          null
        ],
        "line": 48
      }
    ],
    "issues": []
  },
  {
    "id": "CAM002",
    "title": "大樓施工",
    "category": "campus",
    "description": "健身房施工，超熱",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "健身房施工，於是你...",
    "choices": [
      {
        "id": "A",
        "label": "罵歸罵還是繼續去學校健身房",
        "outcomes": [
          {
            "id": "A",
            "result": "天啊你太自律了，受到健身房裡陌生人的崇拜",
            "probability": 100,
            "effects": {
              "energy": 30.0,
              "social": 10.0,
              "stress": 10.0
            }
          }
        ],
        "raw": [
          "天啊你太自律了，受到健身房裡陌生人的崇拜",
          null,
          "=30",
          "=10",
          "=10",
          null,
          null
        ],
        "line": 49
      },
      {
        "id": "B",
        "label": "直接去健工買會員",
        "outcomes": [
          {
            "id": "B",
            "result": "沒錢喝蛋白粉了",
            "probability": 100,
            "effects": {
              "energy": 20.0,
              "money": -1400.0
            }
          }
        ],
        "raw": [
          "沒錢喝蛋白粉了",
          null,
          20.0,
          null,
          null,
          -1400.0,
          null
        ],
        "line": 50
      },
      {
        "id": "C",
        "label": "我不健身了",
        "outcomes": [
          {
            "id": "C",
            "result": "你變成了一坨會呼吸的肉🤩",
            "probability": 100,
            "effects": {
              "energy": -20.0,
              "social": -10.0
            }
          }
        ],
        "raw": [
          "你變成了一坨會呼吸的肉🤩",
          null,
          -20.0,
          -10.0,
          null,
          null,
          null
        ],
        "line": 51
      },
      {
        "id": "D",
        "label": "跑去打羽球",
        "outcomes": [
          {
            "id": "D",
            "result": "哇!你怎麼沒朋友!😊",
            "probability": 100,
            "effects": {
              "energy": -20.0,
              "social": -10.0,
              "stress": 10.0
            }
          }
        ],
        "raw": [
          "哇!你怎麼沒朋友!😊",
          null,
          -20.0,
          -10.0,
          "=10",
          null,
          null
        ],
        "line": 52
      }
    ],
    "issues": []
  },
  {
    "id": "SPE001",
    "title": "喝醉走進鳳梨田",
    "category": "special",
    "description": "是誰住在深海的鳳梨田? 海綿寶寶",
    "rarity": "待定",
    "memo": "https://www.youtube.com/watch?v=gjIXK13AmNE",
    "campus": "ccu",
    "question": "喝醉了，你決定...",
    "choices": [
      {
        "id": "A",
        "label": "去鳳梨田游泳",
        "outcomes": [
          {
            "id": "A",
            "result": "是誰住在深海的鳳梨田? 海綿寶寶",
            "probability": 100,
            "effects": {
              "academics": -20.0,
              "energy": 20.0,
              "social": 20.0,
              "stress": -15.0
            }
          }
        ],
        "raw": [
          "是誰住在深海的鳳梨田? 海綿寶寶",
          -20.0,
          "=20",
          20.0,
          -15.0,
          null,
          null
        ],
        "line": 53
      },
      {
        "id": "B",
        "label": "把朋友以為是曖昧對象，瘋狂告白",
        "outcomes": [
          {
            "id": "B",
            "result": "被朋友發到脆上公審，廣為流傳，路上看到的人都會學一下",
            "probability": 100,
            "effects": {
              "social": -30.0,
              "stress": 30.0
            }
          }
        ],
        "raw": [
          "被朋友發到脆上公審，廣為流傳，路上看到的人都會學一下",
          null,
          null,
          -30.0,
          30.0,
          null,
          null
        ],
        "line": 54
      },
      {
        "id": "C",
        "label": "跟朋友說自己已經轉生成地瓜球，人生沒有煩惱。",
        "outcomes": [
          {
            "id": "C",
            "result": "被做成地瓜球",
            "probability": 100,
            "effects": {},
            "directEnding": {
              "ending_id": "SPE001-C",
              "text": "恭喜你變成了一顆炙手可熱的地瓜球🍠，你是地瓜球界的新星😋"
            }
          }
        ],
        "raw": [
          "被做成地瓜球",
          null,
          null,
          null,
          null,
          null,
          "恭喜你變成了一顆炙手可熱的地瓜球🍠，你是地瓜球界的新星😋"
        ],
        "line": 55
      },
      {
        "id": "D",
        "label": "跑到路邊狂吐，和小新一起睡覺",
        "outcomes": [
          {
            "id": "D",
            "result": "早上起床發現身上有小新的尿尿",
            "probability": 100,
            "effects": {
              "energy": -20.0,
              "stress": 20.0
            }
          }
        ],
        "raw": [
          "早上起床發現身上有小新的尿尿",
          null,
          -20.0,
          null,
          20.0,
          null,
          null
        ],
        "line": 56
      }
    ],
    "issues": []
  },
  {
    "id": "SPE002",
    "title": "麻將學分修滿",
    "category": "special",
    "description": "感覺之後失業可以來中正旁邊開麻將館，很賺",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "朋友約打麻將",
    "choices": [
      {
        "id": "A",
        "label": "從此愛上，每天狂打",
        "outcomes": [
          {
            "id": "A",
            "result": "恭喜你修滿麻將學分，但必修學分全被當，再留一年吧寶貝😚--by少正",
            "probability": 100,
            "effects": {
              "social": 30.0,
              "stress": 50.0
            }
          }
        ],
        "raw": [
          "恭喜你修滿麻將學分，但必修學分全被當，再留一年吧寶貝😚--by少正",
          null,
          null,
          30.0,
          50.0,
          null,
          null
        ],
        "line": 57
      },
      {
        "id": "B",
        "label": "拒絕朋友，在家卷",
        "outcomes": [
          {
            "id": "B",
            "result": "你朋友覺得你沒料，跟你絕交",
            "probability": 100,
            "effects": {
              "social": -30.0
            }
          }
        ],
        "raw": [
          "你朋友覺得你沒料，跟你絕交",
          null,
          null,
          -30.0,
          null,
          null,
          null
        ],
        "line": 58
      }
    ],
    "issues": [
      "相鄰第 59 列選項歸屬待確認"
    ]
  },
  {
    "id": "SOC002",
    "title": "久聚",
    "category": "social",
    "description": "這是喝酒的地方，可以邊喝邊唱還有桌遊，氣氛很好",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/4TKB9uDM2FhbxU7fA",
    "campus": "ccu",
    "question": "朋友約久聚喝酒，但明天必修課有小考，這時你會",
    "choices": [
      {
        "id": "A",
        "label": "答應他",
        "outcomes": [
          {
            "id": "A",
            "result": "明天小考直接睡過頭",
            "probability": 100,
            "effects": {
              "academics": -30.0
            }
          }
        ],
        "raw": [
          "明天小考直接睡過頭",
          -30.0,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 60
      },
      {
        "id": "B",
        "label": "拒絕他",
        "outcomes": [
          {
            "id": "B",
            "result": "明天小考直接睡過頭",
            "probability": 100,
            "effects": {
              "academics": -30.0
            }
          }
        ],
        "raw": [
          "明天小考直接睡過頭",
          -30.0,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 61
      }
    ],
    "issues": []
  },
  {
    "id": "SPE003",
    "title": "91",
    "category": "social",
    "description": "這是很便宜的KTV，只是要下山",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/i9p3bjdxDkYoNCty8",
    "campus": "ccu",
    "question": null,
    "choices": [
      {
        "id": "C",
        "label": "拒絕，在家偷卷，然後嗆朋友都不揪自己",
        "outcomes": [
          {
            "id": "C",
            "result": "神人",
            "probability": 100,
            "effects": {
              "academics": 30.0,
              "social": -20.0
            }
          }
        ],
        "raw": [
          "神人",
          30.0,
          null,
          -20.0,
          null,
          null,
          null
        ],
        "line": 62
      },
      {
        "id": "D",
        "label": "答應，但在喝酒的時候還在偷卷",
        "outcomes": [
          {
            "id": "D",
            "result": "欸你很解",
            "probability": 100,
            "effects": {
              "energy": -20.0,
              "social": 20.0,
              "stress": 20.0
            }
          }
        ],
        "raw": [
          "欸你很解",
          null,
          -20.0,
          20.0,
          20.0,
          null,
          null
        ],
        "line": 63
      }
    ],
    "issues": [
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "CAM003",
    "title": "神秘樹臭味",
    "category": "campus",
    "description": "原本只是想悠閒地騎在校園裡，沒想到迎面而來的不是花香，而是一股神祕的臭味。抬頭一看，樹木長得枝繁葉茂，散發出來的氣味卻像在煉製什麼生化武器。你開始懷疑這棵樹是不是偷偷修煉成精，正在用臭味驅逐人類。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "在下課回宿舍的路上，聞到神秘樹臭味",
    "choices": [
      {
        "id": "A",
        "label": "啊~好香",
        "outcomes": [
          {
            "id": "A",
            "result": null,
            "probability": 100,
            "effects": {},
            "directEnding": {
              "ending_id": "CAM003-A",
              "text": "其實你是外星人吧!"
            }
          }
        ],
        "raw": [
          null,
          null,
          null,
          null,
          null,
          null,
          "其實你是外星人吧!"
        ],
        "line": 64
      },
      {
        "id": "B",
        "label": "臭到去低卡公審樹",
        "outcomes": [
          {
            "id": "B",
            "result": "你的低卡流量很高喔!",
            "probability": 100,
            "effects": {}
          }
        ],
        "raw": [
          "你的低卡流量很高喔!",
          null,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 65
      }
    ],
    "issues": [
      "B 五項數值全空"
    ]
  },
  {
    "id": "CAM004",
    "title": "世界大戰",
    "category": "campus",
    "description": "遇到很吵的車，觸發持續一段時間的戰爭音效",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [
      {
        "id": "C",
        "label": "「原來這就是自由的味道。」再吸一口，試圖融入中正。",
        "outcomes": [
          {
            "id": "C",
            "result": "麻麻，有神人欸那裡!",
            "probability": 100,
            "effects": {
              "energy": 20.0,
              "social": 10.0,
              "stress": -15.0
            }
          }
        ],
        "raw": [
          "麻麻，有神人欸那裡!",
          null,
          "=20",
          "=10",
          -15.0,
          null,
          null
        ],
        "line": 66
      }
    ],
    "issues": [
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "CAM005",
    "title": "學費在天上飛",
    "category": "campus",
    "description": "校慶施放10分鐘煙火",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "校慶到了，你會?",
    "choices": [
      {
        "id": "A",
        "label": "當然是還要回家",
        "outcomes": [],
        "raw": [
          null,
          20.0,
          null,
          -10.0,
          null,
          null,
          null
        ],
        "line": 68
      },
      {
        "id": "B",
        "label": "當然是留下來看學費",
        "outcomes": [],
        "raw": [
          null,
          null,
          null,
          20.0,
          null,
          null,
          null
        ],
        "line": 69
      },
      {
        "id": "C",
        "label": "去低卡上揪人一起逛",
        "outcomes": [],
        "raw": [
          null,
          null,
          null,
          30.0,
          null,
          null,
          null
        ],
        "line": 70
      },
      {
        "id": "D",
        "label": "資工系的狗就是要留在圖書館打code，為明天的期中考做準備😘",
        "outcomes": [],
        "raw": [
          null,
          30.0,
          null,
          -20.0,
          20.0,
          null,
          null
        ],
        "line": 71
      }
    ],
    "issues": [
      "A 缺結果",
      "B 缺結果",
      "C 缺結果",
      "D 缺結果"
    ]
  },
  {
    "id": "CAM006",
    "title": "流星花園朝聖團",
    "category": "campus",
    "description": "遇到在道路中央拍照的遊客，騎車必須繞道",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "準備去圖書館讀書，遇到流星花園朝聖團",
    "choices": [
      {
        "id": "A",
        "label": "ㄟ不是流星花園是什麼，沒聽過",
        "outcomes": [
          {
            "id": "A",
            "result": "蛤 代溝",
            "probability": 100,
            "effects": {
              "social": -10.0
            }
          }
        ],
        "raw": [
          "蛤 代溝",
          null,
          null,
          -10.0,
          null,
          null,
          null
        ],
        "line": 72
      },
      {
        "id": "B",
        "label": "幹又在擋路，想撞下去",
        "outcomes": [
          {
            "id": "B",
            "result": "我們是乖寶寶，怎麼可能撞的對吧😏",
            "probability": 100,
            "effects": {
              "stress": 20.0
            }
          }
        ],
        "raw": [
          "我們是乖寶寶，怎麼可能撞的對吧😏",
          null,
          null,
          null,
          20.0,
          null,
          null
        ],
        "line": 73
      }
    ],
    "issues": [
      "相鄰第 74 列選項歸屬待確認"
    ]
  },
  {
    "id": "CAM007",
    "title": "寧靜奶茶湖",
    "category": "campus",
    "description": "颱風雨水沖刷泥土入湖，湖水變奶茶色",
    "rarity": "待定",
    "memo": "https://ccu-navigation.ccu.edu.tw/p/426-1253-19.php?Lang=zh-tw",
    "campus": "ccu",
    "question": "颱風天後，你經過寧靜湖",
    "choices": [
      {
        "id": "A",
        "label": "欸怎麼有泰奶，我要去買珍珠加",
        "outcomes": [
          {
            "id": "A",
            "result": "好喝",
            "probability": 100,
            "effects": {
              "energy": -15.0
            }
          }
        ],
        "raw": [
          "好喝",
          null,
          -15.0,
          null,
          null,
          null,
          null
        ],
        "line": 75
      },
      {
        "id": "B",
        "label": "我去繞幾圈玩一下皮克敏",
        "outcomes": [
          {
            "id": "B",
            "result": "打不到蘑菇",
            "probability": 100,
            "effects": {
              "energy": 20.0
            }
          }
        ],
        "raw": [
          "打不到蘑菇",
          null,
          20.0,
          null,
          null,
          null,
          null
        ],
        "line": 76
      },
      {
        "id": "C",
        "label": "蛤，中正什麼時候有湖，我怎麼不知道",
        "outcomes": [],
        "raw": [
          null,
          -20.0,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 77
      },
      {
        "id": "D",
        "label": "看到尼斯湖水怪",
        "outcomes": [
          {
            "id": "D",
            "result": "被抓走",
            "probability": 100,
            "effects": {}
          }
        ],
        "raw": [
          "被抓走",
          null,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 78
      }
    ],
    "issues": [
      "C 缺結果",
      "D 五項數值全空"
    ]
  },
  {
    "id": "CAM008",
    "title": "狗生勝利組",
    "category": "campus",
    "description": "每天都看到小新在不同的學院睡覺，而我在為我的學分煩惱，小新才是真正懂得享受大學的人，而你只是來幫學校繳學費的",
    "rarity": "待定",
    "memo": "狗狗學長姐都比人會過馬路",
    "campus": "ccu",
    "question": "在圖書館的門口看到小新又在睡",
    "choices": [
      {
        "id": "A",
        "label": "開始各種摸摸和拍照",
        "outcomes": [
          {
            "id": "A",
            "result": "小新四腳朝天",
            "probability": 100,
            "effects": {
              "stress": -20.0
            }
          }
        ],
        "raw": [
          "小新四腳朝天",
          null,
          null,
          null,
          -20.0,
          null,
          null
        ],
        "line": 79
      },
      {
        "id": "B",
        "label": "我們來比狗叫大賽吧!",
        "outcomes": [
          {
            "id": "B",
            "result": "旺旺旺旺旺旺旺旺旺旺",
            "probability": 100,
            "effects": {
              "social": 20.0,
              "stress": -20.0
            }
          }
        ],
        "raw": [
          "旺旺旺旺旺旺旺旺旺旺",
          null,
          null,
          "=20",
          -20.0,
          null,
          null
        ],
        "line": 80
      },
      {
        "id": "C",
        "label": "乾狗都過得比我爽，所以原地躺下跟它一起睡",
        "outcomes": [],
        "raw": [
          null,
          null,
          null,
          null,
          -15.0,
          null,
          null
        ],
        "line": 81
      },
      {
        "id": "D",
        "label": "不是我早上不是才剛看過他在創新大樓外面",
        "outcomes": [],
        "raw": [
          null,
          20.0,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 82
      }
    ],
    "issues": [
      "C 缺結果",
      "D 缺結果"
    ]
  },
  {
    "id": "CAM009",
    "title": "大腳逛中正",
    "category": "campus",
    "description": "新生週徒步逛校園，連續上坡消耗體力",
    "rarity": "待定",
    "memo": "不買電動車獲得超強腳力",
    "campus": "ccu",
    "question": "新生週開始了，你的電動車技能被封印",
    "choices": [
      {
        "id": "A",
        "label": "和學長姊一起大腳逛中正，爬坡一個禮拜",
        "outcomes": [
          {
            "id": "A",
            "result": "累到還沒開學，已想休學",
            "probability": 100,
            "effects": {
              "energy": -20.0,
              "social": 10.0,
              "stress": 20.0
            }
          }
        ],
        "raw": [
          "累到還沒開學，已想休學",
          null,
          -20.0,
          10.0,
          20.0,
          null,
          null
        ],
        "line": 83
      },
      {
        "id": "B",
        "label": "假裝身體不舒服，在宿舍睡覺",
        "outcomes": [
          {
            "id": "B",
            "result": "忘記要選課",
            "probability": 100,
            "effects": {
              "academics": -30.0
            }
          }
        ],
        "raw": [
          "忘記要選課",
          -30.0,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 84
      },
      {
        "id": "C",
        "label": "蛤???有新生週喔",
        "outcomes": [
          {
            "id": "C",
            "result": "還在ㄎㄧㄤˉ",
            "probability": 100,
            "effects": {
              "academics": -30.0,
              "social": -10.0
            }
          }
        ],
        "raw": [
          "還在ㄎㄧㄤˉ",
          -30.0,
          null,
          -10.0,
          null,
          null,
          null
        ],
        "line": 85
      }
    ],
    "issues": []
  },
  {
    "id": "CAM010",
    "title": "二一門的詛咒",
    "category": "campus",
    "description": "經過共教旁傳說會被死當的拱門，沒人敢試。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": "第一次看到二一門，你會?",
    "choices": [
      {
        "id": "A",
        "label": "二一是什麼，可以吃嗎",
        "outcomes": [
          {
            "id": "A",
            "result": "tasty~",
            "probability": 100,
            "effects": {
              "energy": 20.0,
              "stress": -10.0
            }
          }
        ],
        "raw": [
          "tasty~",
          null,
          "=20",
          null,
          -10.0,
          null,
          null
        ],
        "line": 86
      },
      {
        "id": "B",
        "label": "走過去，哈哈哈怎麼可能現在還有人會被二一",
        "outcomes": [
          {
            "id": "B",
            "result": "你連續三學期一半以上不及格!",
            "probability": 100,
            "effects": {},
            "directEnding": {
              "ending_id": "CAM010-B",
              "text": "你被退學了!"
            }
          }
        ],
        "raw": [
          "你連續三學期一半以上不及格!",
          null,
          null,
          null,
          null,
          null,
          "你被退學了!"
        ],
        "line": 87
      },
      {
        "id": "C",
        "label": "從此沒出現在二一門方圓500公尺以內過",
        "outcomes": [],
        "raw": [
          null,
          10.0,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 88
      },
      {
        "id": "D",
        "label": "太好看了吧，我要去拍照",
        "outcomes": [],
        "raw": [
          null,
          -10.0,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 89
      }
    ],
    "issues": [
      "C 缺結果",
      "D 缺結果"
    ]
  },
  {
    "id": "TRA006",
    "title": "上下課交通地獄",
    "category": "transport",
    "description": "尖峰時間校園車流混亂",
    "rarity": "待定",
    "memo": "老師再見，小朋友再見，大家明天ＯＯ見",
    "campus": "ccu",
    "question": "上下課經過車流量超大的中正交通地獄",
    "choices": [
      {
        "id": "A",
        "label": "閃啦！閃啦！撞到不負責喔！",
        "outcomes": [],
        "raw": [
          null,
          null,
          null,
          null,
          null,
          null,
          null
        ],
        "line": 90
      }
    ],
    "issues": [
      "第 91 列缺選項文字",
      "第 92 列缺選項文字",
      "缺問題或不足兩個選項",
      "A 缺結果"
    ]
  },
  {
    "id": "TRA007",
    "title": "鬼切三寶",
    "category": "transport",
    "description": "遇到突然鬼切或未戴安全帽的用路人",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 93 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "TRA008",
    "title": "裝飾用紅綠燈",
    "category": "transport",
    "description": "校門口有人無視紅燈",
    "rarity": "待定",
    "memo": "注意安全呦！！！",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 95 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "TRA009",
    "title": "深夜無號誌",
    "category": "transport",
    "description": "午夜後交通號誌停止正常運作",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 97 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "TRA010",
    "title": "阿就沒車位啊",
    "category": "transport",
    "description": "電動車未停停車格而被鎖，阿就沒車位啊，是要我們怎麼樣",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 99 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "TRA011",
    "title": "漫長的返鄉路",
    "category": "transport",
    "description": "選擇前往民雄、嘉義車站或高鐵站的交通方式",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 101 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "TRA012",
    "title": "中正駕訓班",
    "category": "transport",
    "description": "一群人揪團學開車，好像可以一人便宜500，然後可以直接變中正路權最大的四輪大爺",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 103 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "DOR004",
    "title": "蟑螂入侵",
    "category": "housing",
    "description": "可以上中正買賣版徵打蟑螂的人類",
    "rarity": "待定",
    "memo": "會打蟑螂的可以當救世主賺錢",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 105 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "DOR005",
    "title": "新廁所天堂",
    "category": "housing",
    "description": "幸運分配到有新廁所的1至3樓",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 107 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "DOR006",
    "title": "舊廁所地獄",
    "category": "housing",
    "description": "水龍頭壞掉、牆壁發霉、旁邊還有一隻蟑螂在散步\n",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 109 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "DOR007",
    "title": "宿舍豪宅",
    "category": "housing",
    "description": "沒有上下舖且每間有獨立乾濕分離衛浴，宿舍大到可以打羽球",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 111 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "DOR008",
    "title": "消失的抽屜把手",
    "category": "housing",
    "description": "抽屜沒有把手而難以打開",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 113 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "DOR009",
    "title": "隨機掉落物",
    "category": "housing",
    "description": "洗衣途中發現地板襪子或衣服",
    "rarity": "待定",
    "memo": "可以當小天使拍照發在宿舍群提醒",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 115 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "DOR010",
    "title": "吞錢洗衣機",
    "category": "housing",
    "description": "今天你終於決定清洗累積一週的衣服。\n你抱著一大籃衣服走到洗衣間。\n面前有四台洗衣機。\n其中一台貼著故障告示。\n另外三台看起來都很正常。\n但你知道，在中正，外表不能相信",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 117 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "DOR011",
    "title": "便宜租屋",
    "category": "housing",
    "description": "中正旁邊租屋根本超便，然後還有租補，超爽。宿舍誰愛住誰住。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 119 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "ACA002",
    "title": "運動會後的上機考",
    "category": "study",
    "description": "運動會隔天上機考，到圖書館打Code惡補；限定資工系",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 121 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "ACA003",
    "title": "校長獎",
    "category": "study",
    "description": "達成學業條件後獲得20000元獎金",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 123 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "ACA004",
    "title": "原文書是金磚",
    "category": "study",
    "description": "原文書又貴又厚，選擇購買、借閱或合法免費電子資源",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 125 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "ACA005",
    "title": "分組地獄",
    "category": "study",
    "description": "遇到不做事、失聯或溝通困難的隊友，報告時還遲到",
    "rarity": "待定",
    "memo": "小組互評可以說實話",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 127 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD003",
    "title": "親家好味道",
    "category": "food",
    "description": "沒吃過，但沒人敢去吃。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 129 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD004",
    "title": "果真好喝",
    "category": "food",
    "description": "購買果汁 ; 冬天還會解鎖草莓牛奶",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/85CZJxbocUWQxr6U8",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 131 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD005",
    "title": "中正限定七里香",
    "category": "food",
    "description": "七里香生意很好，乖乖排隊",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/C5aLyfpQwgByWBBFA",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 133 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD006",
    "title": "大吃輪迴",
    "category": "food",
    "description": "吃膩大吃但沒有機車去別處",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 135 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD007",
    "title": "仙草奶烙",
    "category": "food",
    "description": "冬季可觸發燒仙草與自助加料",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/X7FqTiacgHvf97mk8",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 137 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD008",
    "title": "可以可以地瓜球",
    "category": "food",
    "description": "可口可口",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 139 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD009",
    "title": "深夜紅豆餅",
    "category": "food",
    "description": "晚上購買紅豆餅",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 141 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD010",
    "title": "大林夜市",
    "category": "food",
    "description": "前往大林夜市尋找美食",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 143 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD011",
    "title": "斗六炸饅頭",
    "category": "food",
    "description": "夜衝斗六吃炸饅頭",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 145 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "FOD012",
    "title": "奶蛙",
    "category": "food",
    "description": "跑了學校800圈，別人都找到奶龍了，但你還是找不到",
    "rarity": "待定",
    "memo": "奶娃」其實就是網路迷因「奶蛙」（也有人叫它「流動奶龍」）的諧音或常見誤寫，指的是一隻黃色、圓滾滾、表情呆滯又神似青蛙的抽象網路角色。https://baike.baidu.com/item/奶蛙/69649754",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 147 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC003",
    "title": "社團招募",
    "category": "social",
    "description": "選擇加入社團",
    "rarity": "待定",
    "memo": "社團展跟IG帳號可以看到不同社團的有趣內容。",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 149 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC004",
    "title": "鳳凰大道野餐",
    "category": "social",
    "description": "在圖書館前斜坡草地野餐看風景",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/XrFbKJ8gdgHypWdf8",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 151 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC005",
    "title": "露天電影院",
    "category": "social",
    "description": "幸運地觸發了在圖書館前看電影的活動",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 153 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC006",
    "title": "30元高爾夫",
    "category": "social",
    "description": "花費30元體驗打一籃高爾夫球",
    "rarity": "待定",
    "memo": "太陽下山有機率能看到美麗天空！租桿每支20元",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 155 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC007",
    "title": "E棟撞球室",
    "category": "social",
    "description": "前往E棟B1打撞球，可接觸撞球校隊",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 157 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC008",
    "title": "夜衝阿里山",
    "category": "social",
    "description": "半夜出發看日出",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 159 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC009",
    "title": "愛情大草原",
    "category": "social",
    "description": "前往愛情大草原看流星",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 161 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC010",
    "title": "戀愛學分零分",
    "category": "social",
    "description": "可以吃",
    "rarity": "待定",
    "memo": "要認真負責呦",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 163 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC011",
    "title": "中正電機創造奇蹟",
    "category": "social",
    "description": "宿營口號，我們是資工系宿營，但我們的口號和電機系有關",
    "rarity": "待定",
    "memo": "有事找電機><",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 165 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SOC012",
    "title": "直gay王",
    "category": "social",
    "description": "宿營迷因，學長在法式熱吻",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 167 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SPE004",
    "title": "後山採礦",
    "category": "special",
    "description": "挖土通識課低機率挖到珍貴礦物",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 169 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  },
  {
    "id": "SPE005",
    "title": "大林慈濟急診副本",
    "category": "special",
    "description": "生病前往大林慈濟醫院，可能等待三小時；可接續宿營流感",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/iacCsf8BuQ5YonoQ8",
    "campus": "ccu",
    "question": null,
    "choices": [],
    "issues": [
      "第 171 列缺選項文字",
      "缺問題或不足兩個選項"
    ]
  }
];
const unlinkedRows = [
  {
    "line": 59,
    "row": [
      null,
      null,
      "C",
      "蛤我不會",
      " 習得初階麻將技巧",
      null,
      null,
      null,
      null,
      null,
      null
    ]
  },
  {
    "line": 74,
    "row": [
      null,
      null,
      "C",
      "開始比手畫腳要融入他們，來啊，一起拍阿😏",
      "WELCOME!!!!!!!!!!",
      null,
      null,
      30.0,
      20.0,
      null,
      null
    ]
  }
];
const endingRows = [
  {
    "source_page": 1,
    "stat": "體力",
    "source_range": "0-20%",
    "text": "暴斃(猝死)",
    "ending_id": "END001"
  },
  {
    "source_page": 1,
    "stat": "體力",
    "source_range": "0-20%",
    "text": "因為長期不運動，被教授誤認為人體模型，搬進實驗室展示",
    "ending_id": "END002"
  },
  {
    "source_page": 1,
    "stat": "體力",
    "source_range": "0-20%",
    "text": "因為太常跑保健中心，被聘為保健中心形象代言人",
    "ending_id": "END003"
  },
  {
    "source_page": 1,
    "stat": "體力",
    "source_range": "0-20%",
    "text": "與宿舍床鋪融為一體，從此成為宿舍的都市傳說。",
    "ending_id": "END004"
  },
  {
    "source_page": 1,
    "stat": "體力",
    "source_range": "80-100%",
    "text": "被教練看中，去當奧運國手",
    "ending_id": "END005"
  },
  {
    "source_page": 1,
    "stat": "體力",
    "source_range": "80-100%",
    "text": "每天從嘉義市區跑步到民雄上課，最後被中正大學奉為都市傳說",
    "ending_id": "END006"
  },
  {
    "source_page": 1,
    "stat": "體力",
    "source_range": "80-100%",
    "text": "體能測驗太強，老師宣布退休",
    "ending_id": "END007"
  },
  {
    "source_page": 1,
    "stat": "體力",
    "source_range": "80-100%",
    "text": "退學經營健身頻道，粉絲突破百萬",
    "ending_id": "END008"
  },
  {
    "source_page": 1,
    "stat": "學業",
    "source_range": "0-20%",
    "text": "延畢",
    "ending_id": "END009"
  },
  {
    "source_page": 1,
    "stat": "學業",
    "source_range": "0-20%",
    "text": "退學，直接去掃條碼",
    "ending_id": "END010"
  },
  {
    "source_page": 2,
    "stat": "學業",
    "source_range": "0-20%",
    "text": "讀到學弟都變教授了，你還在修大一必修。",
    "ending_id": "END011"
  },
  {
    "source_page": 2,
    "stat": "學業",
    "source_range": "0-20%",
    "text": "校園活化石：因為讀太久，被學校列入校史館永久展示。",
    "ending_id": "END012"
  },
  {
    "source_page": 2,
    "stat": "學業",
    "source_range": "0-20%",
    "text": "每科都考 59 分，教授懷疑你是不是故意的。",
    "ending_id": "END013"
  },
  {
    "source_page": 2,
    "stat": "學業",
    "source_range": "0-20%",
    "text": "每年都修同一堂課，教授已經會幫你保留座位。",
    "ending_id": "END014"
  },
  {
    "source_page": 1,
    "stat": "學業",
    "source_range": "80-100%",
    "text": "考上或推甄台大研究所(學業能力90-94)",
    "specific_range": [
      90,
      94
    ],
    "ending_id": "END015"
  },
  {
    "source_page": 1,
    "stat": "學業",
    "source_range": "80-100%",
    "text": "考上麻省理工(學業能力95-100)",
    "specific_range": [
      95,
      100
    ],
    "ending_id": "END016"
  },
  {
    "source_page": 2,
    "stat": "學業",
    "source_range": "80-100%",
    "text": "教授看你太優秀，直接把研究室交給你，自己跑去退休。",
    "ending_id": "END017"
  },
  {
    "source_page": 2,
    "stat": "學業",
    "source_range": "80-100%",
    "text": "還沒畢業就發表論文，結果教授要求你幫忙改他的論文。",
    "ending_id": "END018"
  },
  {
    "source_page": 2,
    "stat": "學業",
    "source_range": "80-100%",
    "text": "研究報告被誤送到國際研討會，意外獲得世界關注",
    "ending_id": "END019"
  },
  {
    "source_page": 2,
    "stat": "社交",
    "source_range": "0-20%",
    "text": "因為沒有朋友只能待在宿舍修煉，最後成功渡劫飛升",
    "ending_id": "END020"
  },
  {
    "source_page": 2,
    "stat": "社交",
    "source_range": "0-20%",
    "text": "整整四年沒有人知道你的名字，畢業紀念冊直接漏掉你",
    "ending_id": "END021"
  },
  {
    "source_page": 2,
    "stat": "社交",
    "source_range": "0-20%",
    "text": "因為從來沒跟任何人互動，系統判定你是背景 NPC",
    "ending_id": "END022"
  },
  {
    "source_page": 2,
    "stat": "社交",
    "source_range": "0-20%",
    "text": "社交值太低，連詐騙電話都不想打給你",
    "ending_id": "END023"
  },
  {
    "source_page": 2,
    "stat": "社交",
    "source_range": "80-100%",
    "text": "走在校園裡每個人都認識你，最後決定直接出來選里長",
    "ending_id": "END024"
  },
  {
    "source_page": 2,
    "stat": "社交",
    "source_range": "80-100%",
    "text": "畢業前認識全校師生，連校門口的狗都會跟你打招呼。",
    "ending_id": "END025"
  },
  {
    "source_page": 2,
    "stat": "社交",
    "source_range": "80-100%",
    "text": "加入太多社團，最後所有社團都推舉你當社長。",
    "ending_id": "END026"
  },
  {
    "source_page": 2,
    "stat": "社交",
    "source_range": "80-100%",
    "text": "因為朋友太多，畢業後每天都在主持同學婚禮，副業是主持人",
    "ending_id": "END027"
  },
  {
    "source_page": 2,
    "stat": "社交",
    "source_range": "80-100%",
    "text": "每天都有聚餐，已經三年沒自己付過晚餐錢。",
    "ending_id": "END028"
  },
  {
    "source_page": 2,
    "stat": "壓力",
    "source_range": "0-20%",
    "text": "因為完全沒有壓力，被系統判定不是地球人，返回母星研究如何統治地球。",
    "ending_id": "END029"
  },
  {
    "source_page": 2,
    "stat": "壓力",
    "source_range": "80-100%",
    "text": "發瘋(去鳳梨田游泳並附上鳳梨維基百科連結了解鳳梨",
    "ending_id": "END030"
  },
  {
    "source_page": 2,
    "stat": "壓力",
    "source_range": "80-100%",
    "text": "因為報告太多，最後進化成印表機，說話都會發出列印聲",
    "ending_id": "END031"
  },
  {
    "source_page": 2,
    "stat": "壓力",
    "source_range": "0-20%",
    "text": "期末考、報告、延畢都無法動搖你，最後被寺廟邀請擔任住持。",
    "ending_id": "END032"
  },
  {
    "source_page": 2,
    "stat": "壓力",
    "source_range": "0-20%",
    "text": "因為情緒太穩定，逐漸變成水豚，每天泡在水裡發呆。",
    "ending_id": "END033"
  },
  {
    "source_page": 2,
    "stat": "壓力",
    "source_range": "0-20%",
    "text": "明明才大學生，卻已經過著退休生活，早上六點起床泡茶",
    "ending_id": "END034"
  },
  {
    "source_page": 2,
    "stat": "壓力",
    "source_range": "0-20%",
    "text": "教授宣布明天期末考，你只淡淡地說：「一切都是宇宙的安排。",
    "ending_id": "END035"
  },
  {
    "source_page": 2,
    "stat": "壓力",
    "source_range": "80-100%",
    "text": "壓力突破人類極限，意識離開肉體，跑去宇宙觀察自己的期末報告。",
    "ending_id": "END036"
  },
  {
    "source_page": 2,
    "stat": "壓力",
    "source_range": "80-100%",
    "text": "看到任何穿襯衫的人，都會下意識喊：「教授，我作業明天交！」",
    "ending_id": "END037"
  },
  {
    "source_page": 2,
    "stat": "金錢",
    "source_range": "生活費歸零",
    "text": "去民雄火車站乞討",
    "ending_id": "END038"
  },
  {
    "source_page": 2,
    "stat": "金錢",
    "source_range": "生活費歸零",
    "text": "去玩魷魚遊戲靠著各大賣場的試吃活動生存，最後成為美食評論家。",
    "ending_id": "END039"
  },
  {
    "source_page": [
      2,
      3
    ],
    "stat": "金錢",
    "source_range": "生活費歸零",
    "text": "因為生活費不夠，被異世界召喚，結果連勇者裝備都要分期付款。",
    "ending_id": "END040"
  },
  {
    "source_page": 3,
    "stat": "金錢",
    "source_range": "生活費歸零",
    "text": "打開錢包發現裡面不是沒錢，而是一個可以通往異世界的黑洞。",
    "ending_id": "END041"
  },
  {
    "source_page": 3,
    "stat": "金錢",
    "source_range": "生活費歸零",
    "text": "每天蒐集寶特瓶換錢，最後成立環保企業。",
    "ending_id": "END042"
  },
  {
    "ending_id": "END043",
    "source_page": 1,
    "category": "普通結局",
    "text": "恭喜你大學順利畢業了(≧∇≦)！去體驗更多的人生吧！"
  },
  {
    "ending_id": "END044",
    "source_page": 1,
    "category": "驚喜結局",
    "text": "被包養( 在交友軟體遇到67歲男，要繼續認識嗎)"
  },
  {
    "ending_id": "END045",
    "source_page": 1,
    "category": "驚喜結局",
    "text": "通識第二向度作業要去後山挖土，結果挖到金礦，一夜暴富。"
  }
];
const generatedEvents = eventCatalog.filter(event => !event.issues.length);
