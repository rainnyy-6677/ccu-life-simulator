const eventCatalog = [
  {
    "id": "ACA001",
    "title": "選課大戰",
    "question": "要選課了，辛辛苦苦排了一堆通識課，結果都沒中?",
    "choices": [
      {
        "id": "A",
        "label": "印加簽單，開學第一週跑狂跑加簽。",
        "outcomes": [
          {
            "id": "A1",
            "result": "沒加簽上",
            "probability": 50.0,
            "effects": {
              "academics": -15.0,
              "energy": -15,
              "social": 5,
              "stress": 10,
              "money": -20.0
            }
          },
          {
            "id": "A2",
            "result": "加簽上",
            "probability": 50.0,
            "effects": {
              "academics": 15.0,
              "energy": -15,
              "social": 5,
              "stress": 10,
              "money": -20.0
            }
          }
        ],
        "raw": [
          "結果 ID：A1\n結果描述：沒加簽上\n機率：50%\n\n結果 ID：A2\n結果描述：加簽上\n機率：50%",
          "A1: -15\nA2: +15",
          -15,
          5,
          10,
          "A1: -20\nA2: -20",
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
            "result": "恭喜你選上超硬的課，有學分了! 但準備期中被搞。",
            "probability": 100,
            "effects": {
              "academics": 10,
              "energy": -20,
              "social": -5,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "恭喜你選上超硬的課，有學分了! 但準備期中被搞。",
          10,
          -20,
          -5,
          15,
          0,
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
              "academics": -15,
              "energy": -5,
              "social": 10,
              "stress": -10,
              "money": 800.0
            }
          },
          {
            "id": "C2",
            "result": "恭喜你度過了愉快的一年!\n\n賠死",
            "probability": 50.0,
            "effects": {
              "academics": -15,
              "energy": -5,
              "social": 10,
              "stress": -10,
              "money": -800.0
            }
          }
        ],
        "raw": [
          "恭喜你度過了愉快的一年!\n\n結果 ID：C1\n結果描述：靠麻將賺大錢\n機率：50%\n\n結果 ID：C2\n結果描述：賠死\n機率：50%",
          -15,
          -5,
          10,
          -10,
          "C1: 800\nC2: -800",
          null
        ],
        "line": 4
      },
      {
        "id": "D",
        "label": "先去睡一覺，明天的事情天再說。",
        "outcomes": [
          {
            "id": "D",
            "result": "恭喜你睡了一晚好覺! 超爽",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": 15,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "恭喜你睡了一晚好覺! 超爽",
          -5,
          15,
          0,
          -10,
          0,
          null
        ],
        "line": 5
      }
    ],
    "issues": [],
    "category": "study",
    "description": "通識學分乞丐，開學瘋狂跑加簽，然後選到一堆超雷，超硬又超麻煩又不甜的課。",
    "rarity": "待定",
    "memo": "中正大學選課問題網址https://oaa.ccu.edu.tw/p/406-1004-13592,r1880.php?Lang=zh-tw",
    "campus": "ccu"
  },
  {
    "id": "ACA002",
    "title": "校長獎",
    "question": "查到校長獎可以拿到豐厚的獎金！所以...",
    "choices": [
      {
        "id": "A",
        "label": "為了獎金選擇刻苦讀到禿頭",
        "outcomes": [
          {
            "id": "A",
            "result": "不～大哥沒有輸，而你卻還是輸給了隔壁的神仙同學。",
            "probability": 100,
            "effects": {
              "academics": 20,
              "energy": -20,
              "social": -10,
              "stress": 20,
              "money": 0
            }
          }
        ],
        "raw": [
          "不～大哥沒有輸，而你卻還是輸給了隔壁的神仙同學。",
          20,
          -20,
          -10,
          20,
          0,
          null
        ],
        "line": 6
      },
      {
        "id": "B",
        "label": "那種東西跟我無緣，隨便讀一讀就好。",
        "outcomes": [
          {
            "id": "B",
            "result": "你拿到了書卷獎",
            "probability": 100,
            "effects": {
              "academics": 15,
              "energy": 5,
              "social": 0,
              "stress": -15,
              "money": 20000
            }
          }
        ],
        "raw": [
          "你拿到了書卷獎",
          15,
          5,
          0,
          -15,
          20000,
          null
        ],
        "line": 7
      },
      {
        "id": "C",
        "label": "每天去圖書館佔位，營造認真讀書的氣氛。",
        "outcomes": [
          {
            "id": "C",
            "result": "讀書三分鐘，拍照三小時，恭喜你變圖書館網美。",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": 0,
              "social": 10,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "讀書三分鐘，拍照三小時，恭喜你變圖書館網美。",
          -5,
          0,
          10,
          5,
          0,
          null
        ],
        "line": 8
      },
      {
        "id": "D",
        "label": "每天傳訊息提醒朋友要認真讀書，自己繼續睡覺。",
        "outcomes": [
          {
            "id": "D",
            "result": "朋友真的拿到了，你每天吵著要他請吃飯。",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": 10,
              "social": 10,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "朋友真的拿到了，你每天吵著要他請吃飯。",
          -5,
          10,
          10,
          -5,
          0,
          null
        ],
        "line": 9
      }
    ],
    "issues": [],
    "category": "study",
    "description": "達成學業條件後獲得20000元獎金",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "ACA003",
    "title": "原文書是金磚",
    "question": "為了上課，你需要課本",
    "choices": [
      {
        "id": "A",
        "label": "購買實體書",
        "outcomes": [
          {
            "id": "A",
            "result": "盤。🍽️但乖寶寶。",
            "probability": 100,
            "effects": {
              "academics": 15,
              "energy": 0,
              "social": 0,
              "stress": 5,
              "money": -1200
            }
          }
        ],
        "raw": [
          "盤。🍽️但乖寶寶。",
          15,
          0,
          0,
          5,
          -1200,
          null
        ],
        "line": 10
      },
      {
        "id": "B",
        "label": "購買網上電子書",
        "outcomes": [
          {
            "id": "B",
            "result": "盤。🍽️但乖寶寶。",
            "probability": 100,
            "effects": {
              "academics": 12,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": -600
            }
          }
        ],
        "raw": [
          "盤。🍽️但乖寶寶。",
          12,
          0,
          0,
          0,
          -600,
          null
        ],
        "line": 11
      },
      {
        "id": "C",
        "label": "翻遍瀏覽器找尋免費資源",
        "outcomes": [
          {
            "id": "C",
            "result": "全對，拿這些錢去買0050還比較有用。",
            "probability": 100,
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "全對，拿這些錢去買0050還比較有用。",
          5,
          0,
          0,
          5,
          0,
          null
        ],
        "line": 12
      }
    ],
    "issues": [],
    "category": "study",
    "description": "原文書又貴又厚，選擇購買、借閱或合法免費電子資源。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "ACA004",
    "title": "分組地獄",
    "question": "強制小組報告又來了！，你會?",
    "choices": [
      {
        "id": "A",
        "label": "積極找一個扛扛的隊友",
        "outcomes": [
          {
            "id": "A",
            "result": "你變成隊友的小嬌妻",
            "probability": 100,
            "effects": {
              "academics": 10,
              "energy": 0,
              "social": 10,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "你變成隊友的小嬌妻",
          10,
          0,
          10,
          -10,
          0,
          null
        ],
        "line": 13
      },
      {
        "id": "B",
        "label": "當然是和朋友",
        "outcomes": [
          {
            "id": "B",
            "result": "要爛一起爛",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": 0,
              "social": 15,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "要爛一起爛",
          -5,
          0,
          15,
          -5,
          0,
          null
        ],
        "line": 14
      },
      {
        "id": "C",
        "label": "隨便啦，等系統自己分配就好了。",
        "outcomes": [
          {
            "id": "C",
            "result": "喔吼～你扛下了所有",
            "probability": 100,
            "effects": {
              "academics": 15,
              "energy": -15,
              "social": -5,
              "stress": 20,
              "money": 0
            }
          }
        ],
        "raw": [
          "喔吼～你扛下了所有",
          15,
          -15,
          -5,
          20,
          0,
          null
        ],
        "line": 15
      },
      {
        "id": "D",
        "label": "直接在班群徵求隊友：「還有人缺組員嗎？」",
        "outcomes": [
          {
            "id": "D",
            "result": "沒人回你，大家都有組。",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": 0,
              "social": -10,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "沒人回你，大家都有組。",
          -5,
          0,
          -10,
          10,
          0,
          null
        ],
        "line": 16
      }
    ],
    "issues": [],
    "category": "study",
    "description": "遇到不做事、失聯或溝通困難的隊友，報告時還遲到。",
    "rarity": "待定",
    "memo": "小組互評可以說實話",
    "campus": "ccu"
  },
  {
    "id": "CAM001",
    "title": "噴水池突襲",
    "question": "去上通識課的路上，被噴水池攻擊",
    "choices": [
      {
        "id": "A",
        "label": "拚命狂躲",
        "outcomes": [
          {
            "id": "A",
            "result": "結果你還是被噴到了，哈哈哈小丑🤡但你不是一個人。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -10,
              "social": 0,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "結果你還是被噴到了，哈哈哈小丑🤡但你不是一個人。",
          0,
          -10,
          0,
          15,
          0,
          null
        ],
        "line": 17
      },
      {
        "id": "B",
        "label": "勇者直接騎過去",
        "outcomes": [
          {
            "id": "B",
            "result": "如果是欣梅爾一定會這樣做的，恭喜擁有免費的保濕噴霧。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "如果是欣梅爾一定會這樣做的，恭喜擁有免費的保濕噴霧。",
          0,
          0,
          0,
          5,
          0,
          null
        ],
        "line": 18
      },
      {
        "id": "C",
        "label": "騎外面一圈繞過去",
        "outcomes": [
          {
            "id": "C",
            "result": "乾要遲到了",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": -5,
              "social": 0,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "乾要遲到了",
          -5,
          -5,
          0,
          10,
          0,
          null
        ],
        "line": 19
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "原來噴水池還有攻擊人這個功能，學到了，中正大學拉完，然後晚上還有霓虹燈色的燈，超醜。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "CAM002",
    "title": "大樓施工",
    "question": "健身房施工，於是你...",
    "choices": [
      {
        "id": "A",
        "label": "罵歸罵還是繼續去學校健身房",
        "outcomes": [
          {
            "id": "A",
            "result": "施工沒冷氣，練到熱死法克。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 30,
              "social": 10,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "施工沒冷氣，練到熱死法克。",
          0,
          30,
          10,
          10,
          0,
          null
        ],
        "line": 20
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
              "academics": 0,
              "energy": 20,
              "social": 0,
              "stress": 0,
              "money": -1400
            }
          }
        ],
        "raw": [
          "沒錢喝蛋白粉了",
          0,
          20,
          0,
          0,
          -1400,
          null
        ],
        "line": 21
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
              "academics": 0,
              "energy": -20,
              "social": -10,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "你變成了一坨會呼吸的肉🤩",
          0,
          -20,
          -10,
          0,
          0,
          null
        ],
        "line": 22
      },
      {
        "id": "D",
        "label": "跑去打羽球",
        "outcomes": [
          {
            "id": "D",
            "result": "哇揪不到人跟你一起打😊",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -20,
              "social": -10,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "哇揪不到人跟你一起打😊",
          0,
          -20,
          -10,
          10,
          0,
          null
        ],
        "line": 23
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "健身房施工，超熱。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "CAM003",
    "title": "神秘樹臭味",
    "question": "在下課回宿舍的路上，聞到神秘樹臭味",
    "choices": [
      {
        "id": "A",
        "label": "啊~好香",
        "outcomes": [
          {
            "id": "A",
            "result": "你很重口味欸",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -5,
              "money": 0
            },
            "directEnding": {
              "ending_id": "CAM003-A",
              "text": "其實你是外星人吧!"
            }
          }
        ],
        "raw": [
          "你很重口味欸",
          0,
          0,
          0,
          -5,
          0,
          "其實你是外星人吧!"
        ],
        "line": 24
      },
      {
        "id": "B",
        "label": "臭到去低卡公審樹",
        "outcomes": [
          {
            "id": "B",
            "result": "你的低卡流量很高喔!",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 10,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "你的低卡流量很高喔!",
          0,
          0,
          10,
          5,
          0,
          null
        ],
        "line": 25
      },
      {
        "id": "C",
        "label": "「原來這就是自由的味道。」再吸一口，試圖融入中正。",
        "outcomes": [
          {
            "id": "C",
            "result": "麻麻，有神人欸那裡!",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 20,
              "social": 10,
              "stress": -15,
              "money": 0
            }
          }
        ],
        "raw": [
          "麻麻，有神人欸那裡!",
          0,
          20,
          10,
          -15,
          0,
          null
        ],
        "line": 26
      },
      {
        "id": "D",
        "label": "把樹砍掉",
        "outcomes": [
          {
            "id": "D",
            "result": "砍不完中正到處都有它",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -15,
              "social": -10,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "砍不完中正到處都有它",
          0,
          -15,
          -10,
          15,
          0,
          null
        ],
        "line": 27
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "原本只是想悠閒地騎在校園裡，沒想到迎面而來的不是花香，而是一股神祕的臭味。抬頭一看，樹木長得枝繁葉茂，散發出來的氣味卻像在煉製什麼生化武器。你開始懷疑這棵樹是不是偷偷修煉成精，正在用臭味驅逐人類。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "CAM004",
    "title": "世界大戰",
    "question": "路過停車場，不小心碰到一台車，結果車開始發瘋，警報器直接響到像第三次世界大戰，這時你會?",
    "choices": [
      {
        "id": "A",
        "label": "幹 媽的 誰的破車，發哀居限動臭他。",
        "outcomes": [
          {
            "id": "A",
            "result": "一堆人碰到一樣的車，引發共鳴。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 10,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "一堆人碰到一樣的車，引發共鳴。",
          0,
          0,
          10,
          5,
          0,
          null
        ],
        "line": 28
      },
      {
        "id": "B",
        "label": "既然都響了，把它牽走並藏起來。",
        "outcomes": [
          {
            "id": "B",
            "result": "你被車主告了，但因為對方長太好看，你一見鍾情。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -10,
              "stress": 20,
              "money": -1500
            }
          }
        ],
        "raw": [
          "你被車主告了，但因為對方長太好看，你一見鍾情。",
          0,
          0,
          -10,
          20,
          -1500,
          null
        ],
        "line": 29
      },
      {
        "id": "C",
        "label": "「不是欸，你有需要叫成這樣嗎？」開始跟車講道理。",
        "outcomes": [
          {
            "id": "C",
            "result": "車主在旁邊覺得你有病",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "車主在旁邊覺得你有病",
          0,
          0,
          -5,
          5,
          0,
          null
        ],
        "line": 30
      },
      {
        "id": "D",
        "label": "習以為常，又有人碰到了。",
        "outcomes": [
          {
            "id": "D",
            "result": "哈哈哈哈哈",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "哈哈哈哈哈",
          0,
          0,
          0,
          -5,
          0,
          null
        ],
        "line": 31
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "遇到很吵的車，觸發持續一段時間的戰爭音效。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "CAM005",
    "title": "學費在天上飛",
    "question": "校慶到了，你會?",
    "choices": [
      {
        "id": "A",
        "label": "當然是回家",
        "outcomes": [
          {
            "id": "A",
            "result": "你錯過了你的學費",
            "probability": 100,
            "effects": {
              "academics": 20,
              "energy": 10,
              "social": -10,
              "stress": -10,
              "money": -300
            }
          }
        ],
        "raw": [
          "你錯過了你的學費",
          20,
          10,
          -10,
          -10,
          -300,
          null
        ],
        "line": 32
      },
      {
        "id": "B",
        "label": "當然是留下來看學費",
        "outcomes": [
          {
            "id": "B",
            "result": "其實滿物超所值的，很青春。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 20,
              "stress": -10,
              "money": -200
            }
          }
        ],
        "raw": [
          "其實滿物超所值的，很青春。",
          0,
          -5,
          20,
          -10,
          -200,
          null
        ],
        "line": 33
      },
      {
        "id": "C",
        "label": "去低卡上揪人一起逛",
        "outcomes": [
          {
            "id": "C",
            "result": "恭喜你揪到正緣",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 30,
              "stress": -15,
              "money": -250
            }
          }
        ],
        "raw": [
          "恭喜你揪到正緣",
          0,
          -5,
          30,
          -15,
          -250,
          null
        ],
        "line": 34
      },
      {
        "id": "D",
        "label": "資工系的狗就是要留在圖書館打code，為明天的期中考做準備😘",
        "outcomes": [
          {
            "id": "D",
            "result": "可憐。",
            "probability": 100,
            "effects": {
              "academics": 30,
              "energy": 0,
              "social": -20,
              "stress": 20,
              "money": 0
            }
          }
        ],
        "raw": [
          "可憐。",
          30,
          0,
          -20,
          20,
          0,
          null
        ],
        "line": 35
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "校慶施放10分鐘煙火",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "CAM006",
    "title": "流星花園朝聖團",
    "question": "準備去圖書館讀書，遇到流星花園朝聖團",
    "choices": [
      {
        "id": "A",
        "label": "ㄟ不是流星花園是什麼，沒聽過。",
        "outcomes": [
          {
            "id": "A",
            "result": "蛤 代溝",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -10,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "蛤 代溝",
          0,
          0,
          -10,
          0,
          0,
          null
        ],
        "line": 36
      },
      {
        "id": "B",
        "label": "幹又在擋路，想撞下去。",
        "outcomes": [
          {
            "id": "B",
            "result": "我們是乖寶寶，怎麼可能撞的對吧😏",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "我們是乖寶寶，怎麼可能撞的對吧😏",
          0,
          0,
          0,
          10,
          0,
          null
        ],
        "line": 37
      },
      {
        "id": "C",
        "label": "開始比手畫腳要融入他們，來啊，一起拍阿😏",
        "outcomes": [
          {
            "id": "C",
            "result": "WELCOME!!!!!!!!!!",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 30,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "WELCOME!!!!!!!!!!",
          0,
          0,
          30,
          0,
          0,
          null
        ],
        "line": 38
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "遇到在道路中央拍照的遊客，騎車必須繞道。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "CAM007",
    "title": "寧靜奶茶湖",
    "question": "颱風天後，你經過寧靜湖",
    "choices": [
      {
        "id": "A",
        "label": "欸怎麼有泰奶，我要去買珍珠加。",
        "outcomes": [
          {
            "id": "A",
            "result": "好喝",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -15,
              "social": 0,
              "stress": 0,
              "money": -60
            }
          }
        ],
        "raw": [
          "好喝",
          0,
          -15,
          0,
          0,
          -60,
          null
        ],
        "line": 39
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
              "academics": 0,
              "energy": 20,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "打不到蘑菇",
          0,
          20,
          0,
          0,
          0,
          null
        ],
        "line": 40
      },
      {
        "id": "C",
        "label": "蛤，中正什麼時候有湖，我怎麼不知道。",
        "outcomes": [
          {
            "id": "C",
            "result": "你確定你有中正學生證",
            "probability": 100,
            "effects": {
              "academics": -20,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "你確定你有中正學生證",
          -20,
          0,
          0,
          0,
          0,
          null
        ],
        "line": 41
      },
      {
        "id": "D",
        "label": "看到尼斯湖水怪",
        "outcomes": [
          {
            "id": "D",
            "result": "被抓走",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -20,
              "social": 0,
              "stress": 25,
              "money": 0
            }
          }
        ],
        "raw": [
          "被抓走",
          0,
          -20,
          0,
          25,
          0,
          null
        ],
        "line": 42
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "颱風雨水沖刷泥土入湖，湖水變奶茶色。",
    "rarity": "待定",
    "memo": "https://ccu-navigation.ccu.edu.tw/p/426-1253-19.php?Lang=zh-tw",
    "campus": "ccu"
  },
  {
    "id": "CAM008",
    "title": "狗生勝利組",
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
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -20,
              "money": 0
            }
          }
        ],
        "raw": [
          "小新四腳朝天",
          0,
          0,
          0,
          -20,
          0,
          null
        ],
        "line": 43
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
              "academics": 0,
              "energy": 0,
              "social": 20,
              "stress": -20,
              "money": 0
            }
          }
        ],
        "raw": [
          "旺旺旺旺旺旺旺旺旺旺",
          0,
          0,
          20,
          -20,
          0,
          null
        ],
        "line": 44
      },
      {
        "id": "C",
        "label": "乾狗都過得比我爽，所以原地躺下跟它一起睡。",
        "outcomes": [
          {
            "id": "C",
            "result": "不，你要叫他起床重睡。",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": 15,
              "social": 0,
              "stress": -15,
              "money": 0
            }
          }
        ],
        "raw": [
          "不，你要叫他起床重睡。",
          -5,
          15,
          0,
          -15,
          0,
          null
        ],
        "line": 45
      },
      {
        "id": "D",
        "label": "不是我早上不是才剛看過他在創新大樓外面",
        "outcomes": [
          {
            "id": "D",
            "result": "每天早上都去找小新晨跑",
            "probability": 100,
            "effects": {
              "academics": 20,
              "energy": 15,
              "social": 5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "每天早上都去找小新晨跑",
          20,
          15,
          5,
          -5,
          0,
          null
        ],
        "line": 46
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "每天都看到小新在不同的學院睡覺，而我在為我的學分煩惱，小新才是真正懂得享受大學的人，而你只是來幫學校繳學費的。",
    "rarity": "待定",
    "memo": "狗狗學長姐都比人會過馬路",
    "campus": "ccu"
  },
  {
    "id": "CAM009",
    "title": "大腳逛中正",
    "question": "新生週開始了，你的電動車技能被封印",
    "choices": [
      {
        "id": "A",
        "label": "和學長姊一起大腳逛中正，爬坡一個禮拜。",
        "outcomes": [
          {
            "id": "A",
            "result": "累到還沒開學就想休學",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -20,
              "social": 10,
              "stress": 20,
              "money": 0
            }
          }
        ],
        "raw": [
          "累到還沒開學就想休學",
          0,
          -20,
          10,
          20,
          0,
          null
        ],
        "line": 47
      },
      {
        "id": "B",
        "label": "假裝身體不舒服，在宿舍睡覺。",
        "outcomes": [
          {
            "id": "B",
            "result": "忘記要選課",
            "probability": 100,
            "effects": {
              "academics": -30,
              "energy": 15,
              "social": -10,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "忘記要選課",
          -30,
          15,
          -10,
          10,
          0,
          null
        ],
        "line": 48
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
              "academics": -30,
              "energy": 5,
              "social": -10,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "還在ㄎㄧㄤˉ",
          -30,
          5,
          -10,
          10,
          0,
          null
        ],
        "line": 49
      },
      {
        "id": "D",
        "label": "不去新生週，直接翹掉。",
        "outcomes": [
          {
            "id": "D",
            "result": "噢不開學後沒幾個認識的",
            "probability": 100,
            "effects": {
              "academics": -10,
              "energy": 10,
              "social": -20,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "噢不開學後沒幾個認識的",
          -10,
          10,
          -20,
          5,
          0,
          null
        ],
        "line": 50
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "新生週徒步逛校園，連續上坡消耗體力。",
    "rarity": "待定",
    "memo": "不買電動車獲得超強腳力",
    "campus": "ccu"
  },
  {
    "id": "CAM010",
    "title": "二一門的詛咒",
    "question": "第一次看到二一門，你會?",
    "choices": [
      {
        "id": "A",
        "label": "二一是什麼，可以吃嗎。",
        "outcomes": [
          {
            "id": "A",
            "result": "tasty~",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 20,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "tasty~",
          0,
          20,
          0,
          -10,
          0,
          null
        ],
        "line": 51
      },
      {
        "id": "B",
        "label": "走過去，哈哈哈怎麼可能現在還有人會被二一。",
        "outcomes": [
          {
            "id": "B",
            "result": "你連續三學期一半以上不及格!",
            "probability": 100,
            "effects": {
              "academics": -30,
              "energy": 0,
              "social": 0,
              "stress": 20,
              "money": 0
            },
            "directEnding": {
              "ending_id": "CAM010-B",
              "text": "你被退學了!"
            }
          }
        ],
        "raw": [
          "你連續三學期一半以上不及格!",
          -30,
          0,
          0,
          20,
          0,
          "你被退學了!"
        ],
        "line": 52
      },
      {
        "id": "C",
        "label": "從此沒出現在二一門方圓500公尺以內過",
        "outcomes": [
          {
            "id": "C",
            "result": "共教的課你都翹掉？",
            "probability": 100,
            "effects": {
              "academics": 10,
              "energy": 0,
              "social": -5,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "共教的課你都翹掉？",
          10,
          0,
          -5,
          10,
          0,
          null
        ],
        "line": 53
      },
      {
        "id": "D",
        "label": "太好看了吧，我要去拍照。",
        "outcomes": [
          {
            "id": "D",
            "result": "拿書卷打破二一魔咒",
            "probability": 100,
            "effects": {
              "academics": -10,
              "energy": 0,
              "social": 5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "拿書卷打破二一魔咒",
          -10,
          0,
          5,
          -5,
          0,
          null
        ],
        "line": 54
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "經過共教旁傳說會被死當的拱門，沒人敢試。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "CAM011",
    "title": "下雨天上課奇遇記",
    "question": "下雨天上課奇遇記，你決定...",
    "choices": [
      {
        "id": "A",
        "label": "完全法克",
        "outcomes": [
          {
            "id": "A",
            "result": "超冷，而且雨一直飄，破中正。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -15,
              "social": 0,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "超冷，而且雨一直飄，破中正。",
          0,
          -15,
          0,
          15,
          0,
          null
        ],
        "line": 55
      },
      {
        "id": "B",
        "label": "騎車去",
        "outcomes": [
          {
            "id": "B",
            "result": "結果教授沒來上課",
            "probability": 100,
            "effects": {
              "academics": 5,
              "energy": -10,
              "social": 0,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "結果教授沒來上課",
          5,
          -10,
          0,
          15,
          0,
          null
        ],
        "line": 56
      },
      {
        "id": "C",
        "label": "先睡一下，說不定醒來雨就停了😍",
        "outcomes": [
          {
            "id": "C",
            "result": "雨真的停了，因為已經晚上了。",
            "probability": 100,
            "effects": {
              "academics": -10,
              "energy": 15,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "雨真的停了，因為已經晚上了。",
          -10,
          15,
          0,
          -5,
          0,
          null
        ],
        "line": 57
      },
      {
        "id": "D",
        "label": "翹課翹課翹課",
        "outcomes": [
          {
            "id": "D",
            "result": "又被你爽到一節",
            "probability": 100,
            "effects": {
              "academics": -15,
              "energy": 10,
              "social": -5,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "又被你爽到一節",
          -15,
          10,
          -5,
          -10,
          0,
          null
        ],
        "line": 58
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "下雨下很大，躁到不行。",
    "rarity": null,
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "CAM012",
    "title": "圖書館有八樓",
    "question": "心血來潮想去圖書館，結果發現讀書空間超大，你選擇去...",
    "choices": [
      {
        "id": "A",
        "label": "圖書館的討論室",
        "outcomes": [
          {
            "id": "A",
            "result": "哈哈除了小組作業，平時根本湊不到三個人。",
            "probability": 100,
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": -5,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "哈哈除了小組作業，平時根本湊不到三個人。",
          5,
          0,
          -5,
          5,
          0,
          null
        ],
        "line": 59
      },
      {
        "id": "B",
        "label": "圖書館大窗戶旁的座位",
        "outcomes": [
          {
            "id": "B",
            "result": "OMG超多螞蟻",
            "probability": 100,
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 0,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "OMG超多螞蟻",
          5,
          0,
          0,
          10,
          0,
          null
        ],
        "line": 60
      },
      {
        "id": "C",
        "label": "門口旁樓上可吃東西的座位",
        "outcomes": [
          {
            "id": "C",
            "result": "讀書五分鐘，吃飯兩小時。",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": 10,
              "social": 0,
              "stress": -5,
              "money": -120
            }
          }
        ],
        "raw": [
          "讀書五分鐘，吃飯兩小時。",
          -5,
          10,
          0,
          -5,
          -120,
          null
        ],
        "line": 61
      },
      {
        "id": "D",
        "label": "怎麼可能去圖書館，有這個時間不如在宿舍睡覺。",
        "outcomes": [
          {
            "id": "D",
            "result": "全對，選你正解。",
            "probability": 100,
            "effects": {
              "academics": -10,
              "energy": 15,
              "social": -5,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "全對，選你正解。",
          -10,
          15,
          -5,
          -10,
          0,
          null
        ],
        "line": 62
      }
    ],
    "issues": [],
    "category": "campus",
    "description": "讀書空間超夠，但會有情侶不知道在幹嘛。",
    "rarity": null,
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "DOR001",
    "title": "雷室友",
    "question": "遇到雷室友，不尊重睡眠，垃圾不倒，地板不清，晚回來就算了，腳步聲不放輕，刷牙拿出廁所刷，整間宿舍都他的聲音，還會打呼，做什麼都很大聲，這時你會?",
    "choices": [
      {
        "id": "A",
        "label": "好好溝通，跟他講道理，希望他可以改進。",
        "outcomes": [
          {
            "id": "A",
            "result": "你覺得他有可能改嗎，如果有可能他就不是雷室友了。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 30,
              "money": 0
            }
          }
        ],
        "raw": [
          "你覺得他有可能改嗎，如果有可能他就不是雷室友了。",
          0,
          0,
          0,
          30,
          0,
          null
        ],
        "line": 63
      },
      {
        "id": "B",
        "label": "來釘勾ㄍㄧ阿，誰贏聽誰的。",
        "outcomes": [
          {
            "id": "B",
            "result": "兩敗俱傷，還被宿館退宿。",
            "probability": 100,
            "effects": {
              "academics": -10,
              "energy": -10,
              "social": -20,
              "stress": 20,
              "money": -1500
            }
          }
        ],
        "raw": [
          "兩敗俱傷，還被宿館退宿。",
          -10,
          -10,
          -20,
          20,
          -1500,
          null
        ],
        "line": 64
      },
      {
        "id": "C",
        "label": "放著不管，想說反正就一年。",
        "outcomes": [
          {
            "id": "C",
            "result": "對方更加得寸進尺，邀請蟑螂朋友來打麻將。",
            "probability": 100,
            "effects": {
              "academics": -20,
              "energy": -20,
              "social": -20,
              "stress": 20,
              "money": 0
            }
          }
        ],
        "raw": [
          "對方更加得寸進尺，邀請蟑螂朋友來打麻將。",
          -20,
          -20,
          -20,
          20,
          0,
          null
        ],
        "line": 65
      },
      {
        "id": "D",
        "label": "決定去找小新拜師學藝，它睡哪我睡哪。",
        "outcomes": [
          {
            "id": "D",
            "result": "恭喜你出師了，整個中正地板都是你家，很多人來你家作客。",
            "probability": 100,
            "effects": {
              "academics": 10,
              "energy": -20,
              "social": 25,
              "stress": -20,
              "money": 0
            }
          }
        ],
        "raw": [
          "恭喜你出師了，整個中正地板都是你家，很多人來你家作客。",
          10,
          -20,
          25,
          -20,
          0,
          null
        ],
        "line": 66
      }
    ],
    "issues": [],
    "category": "housing",
    "description": "不尊重睡眠，垃圾不倒，地板不清，晚回來就算了，腳步聲不放輕，刷牙拿出廁所刷，整間宿舍都他的聲音，還會打呼，做什麼都很大聲。",
    "rarity": "待定",
    "memo": "國立中正大學學士班宿舍管理要點https://studentlife.ccu.edu.tw/var/file/34/1034/img/1116/900886791.pdf",
    "campus": "ccu"
  },
  {
    "id": "DOR002",
    "title": "B棟凌晨一點斷網",
    "question": "打排位晉級賽打到一半被斷網，這時你想要？",
    "choices": [
      {
        "id": "A",
        "label": "我以為我是大學生不是高中生，連自己手機的破網路繼續玩。",
        "outcomes": [
          {
            "id": "A",
            "result": "玩到可以去看日出",
            "probability": 100,
            "effects": {
              "academics": -30,
              "energy": -20,
              "social": 20,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "玩到可以去看日出",
          -30,
          -20,
          20,
          -10,
          0,
          null
        ],
        "line": 67
      },
      {
        "id": "B",
        "label": "大崩潰，崩潰到裸奔校園一圈。",
        "outcomes": [
          {
            "id": "B",
            "result": "被發到脆上，你紅了。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 15,
              "social": 15,
              "stress": -20,
              "money": 0
            }
          }
        ],
        "raw": [
          "被發到脆上，你紅了。",
          0,
          15,
          15,
          -20,
          0,
          null
        ],
        "line": 68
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
              "academics": 0,
              "energy": 20,
              "social": -20,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "隔天發現遊戲帳號被檢舉",
          0,
          20,
          -20,
          0,
          0,
          null
        ],
        "line": 69
      },
      {
        "id": "D",
        "label": "分科生沒人權，繳一樣的錢還要被斷網。",
        "outcomes": [
          {
            "id": "D",
            "result": "偷別棟的網路繼續玩",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "偷別棟的網路繼續玩",
          0,
          0,
          0,
          -10,
          0,
          null
        ],
        "line": 70
      }
    ],
    "issues": [],
    "category": "housing",
    "description": "打牌位晉級賽打到一半被斷網，我以為我是大學生不是高中生。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "DOR003",
    "title": "宿舍有雞屎味",
    "question": "某天回宿舍聞到陣陣濃郁的雞屎味，你會?",
    "choices": [
      {
        "id": "A",
        "label": "深吸一口氣：「啊，是中正的味道。」",
        "outcomes": [
          {
            "id": "A",
            "result": "雖然很臭，但雞屎使身體變健康。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "雖然很臭，但雞屎使身體變健康。",
          0,
          10,
          0,
          10,
          0,
          null
        ],
        "line": 71
      },
      {
        "id": "B",
        "label": "打電話給媽媽：「媽，我想回家，這裡連空氣都在霸凌我。」",
        "outcomes": [
          {
            "id": "B",
            "result": "你媽覺得你有病，轉1000元叫你去看醫生。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": -10,
              "money": 1000
            }
          }
        ],
        "raw": [
          "你媽覺得你有病，轉1000元叫你去看醫生。",
          0,
          10,
          0,
          -10,
          1000,
          null
        ],
        "line": 72
      },
      {
        "id": "C",
        "label": "開始研究這個味道能不能做成中正限定香水，說不定可以賺錢。",
        "outcomes": [
          {
            "id": "C",
            "result": "有個神秘人花重金買下了你的特製香水",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -20,
              "money": 100000
            },
            "directEnding": {
              "ending_id": "DOR003-C",
              "text": "被神秘人抓走，關起來研製香水"
            }
          }
        ],
        "raw": [
          "有個神秘人花重金買下了你的特製香水",
          0,
          0,
          0,
          -20,
          100000,
          "被神秘人抓走，關起來研製香水"
        ],
        "line": 73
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
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "那你很適合去種田了",
          0,
          0,
          0,
          -10,
          0,
          null
        ],
        "line": 74
      }
    ],
    "issues": [],
    "category": "housing",
    "description": "別人的大學宿舍有青春的氣息，你的宿舍只有雞屎的氣息。早上臭、晚上臭，開窗臭、關窗悶，空氣清淨機都想直接離職。原本以為上大學是來學習知識的，沒想到第一堂課竟然是如何在雞屎味中生存。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "DOR004",
    "title": "蟑螂入侵",
    "question": "阿！蟑螂跑來作客了！你選擇的迎接方式是？",
    "choices": [
      {
        "id": "A",
        "label": "問宿管它可不可以一起平攤房租",
        "outcomes": [
          {
            "id": "A",
            "result": "被罵撒逼",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "被罵撒逼",
          0,
          0,
          -5,
          10,
          0,
          null
        ],
        "line": 75
      },
      {
        "id": "B",
        "label": "欸 剛好麻將三缺一🙌",
        "outcomes": [
          {
            "id": "B",
            "result": "蟑螂變帥哥跟你一起打",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 15,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "蟑螂變帥哥跟你一起打",
          0,
          -5,
          15,
          -10,
          0,
          null
        ],
        "line": 76
      },
      {
        "id": "C",
        "label": "直接去外面租房子",
        "outcomes": [
          {
            "id": "C",
            "result": "租不到了只能住鳳梨田",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -10,
              "social": -5,
              "stress": 20,
              "money": 0
            }
          }
        ],
        "raw": [
          "租不到了只能住鳳梨田",
          0,
          -10,
          -5,
          20,
          0,
          null
        ],
        "line": 77
      },
      {
        "id": "D",
        "label": "去宿舍群求救",
        "outcomes": [
          {
            "id": "D",
            "result": "花了100元請別人解決",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 10,
              "stress": -10,
              "money": -100
            }
          }
        ],
        "raw": [
          "花了100元請別人解決",
          0,
          0,
          10,
          -10,
          -100,
          null
        ],
        "line": 78
      }
    ],
    "issues": [],
    "category": "housing",
    "description": "可以上中正買賣版徵打蟑螂的人類",
    "rarity": "待定",
    "memo": "會打蟑螂的可以當救世主賺錢",
    "campus": "ccu"
  },
  {
    "id": "DOR005",
    "title": "新廁所天堂和舊廁所地獄",
    "question": "終於要入住中正宿舍了，你覺得你這次的運氣如何?",
    "choices": [
      {
        "id": "A",
        "label": "我可是天選之人欸，這波直接歐皇降臨。",
        "outcomes": [
          {
            "id": "A",
            "result": "恭喜你，抽到健康宿舍囉，會有隨機掉落的斷網和舊到發霉的廁所喔🥳",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "恭喜你，抽到健康宿舍囉，會有隨機掉落的斷網和舊到發霉的廁所喔🥳",
          0,
          -5,
          0,
          10,
          0,
          null
        ],
        "line": 79
      },
      {
        "id": "B",
        "label": "有地方住就偷笑了，我不敢奢求太多😭",
        "outcomes": [
          {
            "id": "B",
            "result": "抽到擁有新廁所的宿舍了!",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "抽到擁有新廁所的宿舍了!",
          0,
          10,
          0,
          -10,
          0,
          null
        ],
        "line": 80
      },
      {
        "id": "C",
        "label": "先不要開心太早，中正很會給人驚喜。",
        "outcomes": [
          {
            "id": "C",
            "result": "沒錯你猜對了👍浴室的天花板有長香菇喔，月底的時候可以加料了呢😍",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "沒錯你猜對了👍浴室的天花板有長香菇喔，月底的時候可以加料了呢😍",
          0,
          -5,
          0,
          10,
          0,
          null
        ],
        "line": 81
      },
      {
        "id": "D",
        "label": "我這輩子沒中過獎，這次應該也不意外吧。",
        "outcomes": [
          {
            "id": "D",
            "result": "不意外的話意外就要來了，恭喜你抽到大大大禮包，小新的狗窩!!!",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -15,
              "social": -5,
              "stress": 20,
              "money": 0
            }
          }
        ],
        "raw": [
          "不意外的話意外就要來了，恭喜你抽到大大大禮包，小新的狗窩!!!",
          0,
          -15,
          -5,
          20,
          0,
          null
        ],
        "line": 82
      }
    ],
    "issues": [],
    "category": "housing",
    "description": "幸運分配到有新廁所的1至3樓",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "DOR006",
    "title": "去浴室洗澡沒地方放衣服",
    "question": "想洗澡了，宿舍浴室內沒有專門的放衣服的地方，你決定...",
    "choices": [
      {
        "id": "A",
        "label": "自己買籃子放衣服",
        "outcomes": [
          {
            "id": "A",
            "result": "非常安全，室友都誇你聰明🤓",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 5,
              "stress": -5,
              "money": -150
            }
          }
        ],
        "raw": [
          "非常安全，室友都誇你聰明🤓",
          0,
          5,
          5,
          -5,
          -150,
          null
        ],
        "line": 83
      },
      {
        "id": "B",
        "label": "掛旁邊不會濕就好",
        "outcomes": [
          {
            "id": "B",
            "result": "洗到一半掉下來🥲",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "洗到一半掉下來🥲",
          0,
          0,
          0,
          10,
          0,
          null
        ],
        "line": 84
      },
      {
        "id": "C",
        "label": "每次洗澡都請同學幫你拿進去",
        "outcomes": [
          {
            "id": "C",
            "result": "好色喔",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 10,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "好色喔",
          0,
          0,
          10,
          0,
          0,
          null
        ],
        "line": 85
      },
      {
        "id": "D",
        "label": "當然是洗好後再出來穿阿",
        "outcomes": [
          {
            "id": "D",
            "result": "你們只是室友關係嗎？",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "你們只是室友關係嗎？",
          0,
          0,
          -5,
          5,
          0,
          null
        ],
        "line": 86
      }
    ],
    "issues": [],
    "category": "housing",
    "description": "只有很細窄掛毛巾的地方跟放滿瓶罐的小格子",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "DOR007",
    "title": "隨機掉落物",
    "question": "去洗衣服發現有人掉衣服裝備，你決定...",
    "choices": [
      {
        "id": "A",
        "label": "拍照並發在宿舍群尋找失主",
        "outcomes": [
          {
            "id": "A",
            "result": "你真是個小天使😇被請晚餐",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 15,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "你真是個小天使😇被請晚餐",
          0,
          5,
          15,
          -5,
          0,
          null
        ],
        "line": 87
      },
      {
        "id": "B",
        "label": "乾我闢事",
        "outcomes": [
          {
            "id": "B",
            "result": "for (int i=0; i<100; i++){\n    printf(\"道德-1\");\n}",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "for (int i=0; i<100; i++){\n    printf(\"道德-1\");\n}",
          0,
          0,
          0,
          0,
          0,
          null
        ],
        "line": 88
      },
      {
        "id": "C",
        "label": "ㄟ?我剛好缺一件欸，直接偷走。",
        "outcomes": [
          {
            "id": "C",
            "result": "隔天起來你的照片被貼在宿舍大群，你變成了家喻戶曉的通緝犯。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -20,
              "stress": 20,
              "money": 0
            }
          }
        ],
        "raw": [
          "隔天起來你的照片被貼在宿舍大群，你變成了家喻戶曉的通緝犯。",
          0,
          0,
          -20,
          20,
          0,
          null
        ],
        "line": 89
      },
      {
        "id": "D",
        "label": "邊大喊：「誰的衣服掉了！」邊繞校園一圈",
        "outcomes": [
          {
            "id": "D",
            "result": "結果閃電默默的把它叼走😏",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "結果閃電默默的把它叼走😏",
          0,
          -5,
          5,
          -5,
          0,
          null
        ],
        "line": 90
      }
    ],
    "issues": [],
    "category": "housing",
    "description": "洗衣途中發現地板襪子或衣服",
    "rarity": "待定",
    "memo": "可以當小天使拍照發在宿舍群提醒",
    "campus": "ccu"
  },
  {
    "id": "DOR008",
    "title": "吞錢洗衣機",
    "question": "今天你終於決定清洗累積一週的衣服，於是抱著一大籃衣服走到洗衣間，看見面前有四台洗衣機，你選擇...",
    "choices": [
      {
        "id": "A",
        "label": "一台貼著故障告示。",
        "outcomes": [
          {
            "id": "A",
            "result": "每想到它運作正常!!!在這裡，外表不能相信。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -5,
              "money": -30
            }
          }
        ],
        "raw": [
          "每想到它運作正常!!!在這裡，外表不能相信。",
          0,
          0,
          0,
          -5,
          -30,
          null
        ],
        "line": 91
      },
      {
        "id": "B",
        "label": "一台看起來全新，完全沒有人使用。",
        "outcomes": [
          {
            "id": "B",
            "result": "結果它才是大BOSS，洗到一半狂冒煙，裡面的衣服都燒焦了。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 25,
              "money": -1000
            }
          }
        ],
        "raw": [
          "結果它才是大BOSS，洗到一半狂冒煙，裡面的衣服都燒焦了。",
          0,
          0,
          0,
          25,
          -1000,
          null
        ],
        "line": 92
      },
      {
        "id": "C",
        "label": "一台正在運轉，但裡面只有一件襪子。",
        "outcomes": [
          {
            "id": "C",
            "result": "原來這隻襪子不只沾到狗屎還還有一隻乾掉的蟑螂",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 15,
              "money": -30
            }
          }
        ],
        "raw": [
          "原來這隻襪子不只沾到狗屎還還有一隻乾掉的蟑螂",
          0,
          -5,
          0,
          15,
          -30,
          null
        ],
        "line": 93
      },
      {
        "id": "D",
        "label": "一台裡面有一堆衛生紙屑",
        "outcomes": [
          {
            "id": "D",
            "result": "恭喜獲得全身雪花特效，還要重新洗一次。❄️",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 10,
              "money": -60
            }
          }
        ],
        "raw": [
          "恭喜獲得全身雪花特效，還要重新洗一次。❄️",
          0,
          -5,
          0,
          10,
          -60,
          null
        ],
        "line": 94
      }
    ],
    "issues": [],
    "category": "housing",
    "description": "今天你終於決定清洗累積一週的衣服。\n你抱著一大籃衣服走到洗衣間。\n面前有四台洗衣機。\n其中一台貼著故障告示。\n另外三台看起來都很正常。\n但你知道，在中正，外表不能相信",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "FOD001",
    "title": "半夜吃滷味",
    "question": "半夜超餓，跑去吃滷味",
    "choices": [
      {
        "id": "A",
        "label": "吃豪記",
        "outcomes": [
          {
            "id": "A",
            "result": "路上偶遇朋友，他很傷心，因為你不揪他。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": -10,
              "stress": 5,
              "money": -200
            }
          }
        ],
        "raw": [
          "路上偶遇朋友，他很傷心，因為你不揪他。",
          0,
          5,
          -10,
          5,
          -200,
          null
        ],
        "line": 95
      },
      {
        "id": "B",
        "label": "吃王仔",
        "outcomes": [
          {
            "id": "B1",
            "result": "不想花錢，旁邊的陌生人給了你名片去玩魷魚遊戲結果。 \n你贏得了最終獎金",
            "probability": 50.0,
            "effects": {
              "academics": 0,
              "energy": 0,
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
            "result": "不想花錢，旁邊的陌生人給了你名片去玩魷魚遊戲結果。 \n你聰明的拒絕了，但錢包君瘦了。",
            "probability": 50.0,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -10.0,
              "stress": 5.0,
              "money": -200.0
            }
          }
        ],
        "raw": [
          "不想花錢，旁邊的陌生人給了你名片去玩魷魚遊戲結果。 \n結果 ID：B1\n結果描述：你贏得了最終獎金\n機率：50%\n\n結果 ID：B2\n結果描述：你聰明的拒絕了，但錢包君瘦了。\n機率：50%",
          0,
          0,
          "B2: -10",
          "B1: -10\nB2: 5",
          "B1: 1124000000\nB2: -200",
          "B1:恭喜你成為了富豪，擁有花不完的錢，但有為人不知的秘密在等著你..."
        ],
        "line": 96
      },
      {
        "id": "C",
        "label": "吃魯都香",
        "outcomes": [
          {
            "id": "C",
            "result": "被狗狗萌到，跟室友討論要不要養一隻在宿舍。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": -10,
              "stress": 5,
              "money": -200
            }
          }
        ],
        "raw": [
          "被狗狗萌到，跟室友討論要不要養一隻在宿舍。",
          0,
          5,
          -10,
          5,
          -200,
          null
        ],
        "line": 97
      },
      {
        "id": "D",
        "label": "吃十畝田",
        "outcomes": [
          {
            "id": "D",
            "result": "十畝田種鳳梨",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": -10,
              "stress": 5,
              "money": -200
            }
          }
        ],
        "raw": [
          "十畝田種鳳梨",
          0,
          5,
          -10,
          5,
          -200,
          null
        ],
        "line": 98
      }
    ],
    "issues": [],
    "category": "food",
    "description": "很便宜又很爽，我愛豪記。",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/MMKLP1RfpXPJfhWz7",
    "campus": "ccu"
  },
  {
    "id": "FOD002",
    "title": "騎下山買五十嵐",
    "question": "五十嵐癮突然發作，但你人被困在中正，這時你會?",
    "choices": [
      {
        "id": "A",
        "label": "騎機車下去買",
        "outcomes": [
          {
            "id": "A",
            "result": "你朋友要你幫他也買一杯，你答應了但沒買。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -10,
              "social": 0,
              "stress": 0,
              "money": -50
            }
          }
        ],
        "raw": [
          "你朋友要你幫他也買一杯，你答應了但沒買。",
          0,
          -10,
          0,
          0,
          -50,
          null
        ],
        "line": 99
      },
      {
        "id": "B",
        "label": "叫Uber",
        "outcomes": [
          {
            "id": "B",
            "result": "加運費後一杯超過100，e04，破中正。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -5,
              "money": -250
            }
          }
        ],
        "raw": [
          "加運費後一杯超過100，e04，破中正。",
          0,
          5,
          0,
          -5,
          -250,
          null
        ],
        "line": 100
      },
      {
        "id": "C",
        "label": "騎破電動車下去買",
        "outcomes": [
          {
            "id": "C",
            "result": "騎到一半沒電，還要把它扛回中正，心想這破學校誰愛念誰念，我要退學。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -20,
              "social": 0,
              "stress": 10,
              "money": -50
            }
          }
        ],
        "raw": [
          "騎到一半沒電，還要把它扛回中正，心想這破學校誰愛念誰念，我要退學。",
          0,
          -20,
          0,
          10,
          -50,
          null
        ],
        "line": 101
      },
      {
        "id": "D",
        "label": "請有去民雄的朋友幫忙買",
        "outcomes": [
          {
            "id": "D",
            "result": "結果朋友只買了自己的，還在你面前喝給你看。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -20,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "結果朋友只買了自己的，還在你面前喝給你看。",
          0,
          0,
          -20,
          10,
          0,
          null
        ],
        "line": 102
      }
    ],
    "issues": [],
    "category": "food",
    "description": "中正山上沒有五十嵐",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "FOD003",
    "title": "親家好味道",
    "question": "你發文問大學有哪些好吃的，網路上都說：「問就是親家好味道」",
    "choices": [
      {
        "id": "A",
        "label": "那必須去吃!",
        "outcomes": [
          {
            "id": "A",
            "result": "烙賽烙了三天三夜，發誓以後不隨便相信網路上的人。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -25,
              "social": 0,
              "stress": 20,
              "money": -150
            }
          }
        ],
        "raw": [
          "烙賽烙了三天三夜，發誓以後不隨便相信網路上的人。",
          0,
          -25,
          0,
          20,
          -150,
          null
        ],
        "line": 103
      },
      {
        "id": "B",
        "label": "欸好吃",
        "outcomes": [
          {
            "id": "B",
            "result": "你是不是新竹人",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -5,
              "money": -100
            }
          }
        ],
        "raw": [
          "你是不是新竹人",
          0,
          5,
          0,
          -5,
          -100,
          null
        ],
        "line": 104
      }
    ],
    "issues": [],
    "category": "food",
    "description": "沒吃過，但沒人敢去吃。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "FOD004",
    "title": "果真好喝",
    "question": "怎麼辦，突然好想喝現打果汁喔！",
    "choices": [
      {
        "id": "A",
        "label": "去果真買現打果汁喝",
        "outcomes": [
          {
            "id": "A",
            "result": "排隊聽到別系八卦",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 5,
              "stress": -5,
              "money": -70
            }
          }
        ],
        "raw": [
          "排隊聽到別系八卦",
          0,
          5,
          5,
          -5,
          -70,
          null
        ],
        "line": 105
      },
      {
        "id": "B",
        "label": "去鳳梨田挖鳳梨，自己打來喝。",
        "outcomes": [
          {
            "id": "B",
            "result": "被發現，人家用鳳梨砸回來（不要偷人家的鳳梨）",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -10,
              "social": -10,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "被發現，人家用鳳梨砸回來（不要偷人家的鳳梨）",
          0,
          -10,
          -10,
          15,
          0,
          null
        ],
        "line": 106
      },
      {
        "id": "C",
        "label": "自己買水果回來打",
        "outcomes": [
          {
            "id": "C",
            "result": "你室友會很愛你",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 15,
              "stress": -5,
              "money": -150
            }
          }
        ],
        "raw": [
          "你室友會很愛你",
          0,
          5,
          15,
          -5,
          -150,
          null
        ],
        "line": 107
      },
      {
        "id": "D",
        "label": "決定挑戰自己，用嘴巴把水果榨成汁。",
        "outcomes": [
          {
            "id": "D",
            "result": "室友要也喝",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 5,
              "stress": 0,
              "money": -60
            }
          }
        ],
        "raw": [
          "室友要也喝",
          0,
          -5,
          5,
          0,
          -60,
          null
        ],
        "line": 108
      }
    ],
    "issues": [],
    "category": "food",
    "description": "購買果汁 ; 冬天還會解鎖草莓牛奶",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/85CZJxbocUWQxr6U8",
    "campus": "ccu"
  },
  {
    "id": "FOD005",
    "title": "中正限定七里香",
    "question": "朋友揪你去買七里香，你回他...",
    "choices": [
      {
        "id": "A",
        "label": "喝!哪次不喝",
        "outcomes": [
          {
            "id": "A",
            "result": "號碼牌拿到67🫴🫴",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 5,
              "stress": -5,
              "money": -60
            }
          }
        ],
        "raw": [
          "號碼牌拿到67🫴🫴",
          0,
          0,
          5,
          -5,
          -60,
          null
        ],
        "line": 109
      },
      {
        "id": "B",
        "label": "蛤?又是七里香?",
        "outcomes": [
          {
            "id": "B",
            "result": "阿就沒其他店了",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": 5,
              "money": -60
            }
          }
        ],
        "raw": [
          "阿就沒其他店了",
          0,
          0,
          -5,
          5,
          -60,
          null
        ],
        "line": 110
      },
      {
        "id": "C",
        "label": "我比較想喝果真",
        "outcomes": [
          {
            "id": "C",
            "result": "酪梨鮮奶萬歲🙌",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 5,
              "stress": -5,
              "money": -80
            }
          }
        ],
        "raw": [
          "酪梨鮮奶萬歲🙌",
          0,
          5,
          5,
          -5,
          -80,
          null
        ],
        "line": 111
      },
      {
        "id": "D",
        "label": "真的沒有五十嵐嗎🥹",
        "outcomes": [
          {
            "id": "D",
            "result": "你開了一間五十嵐",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 5,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "你開了一間五十嵐",
          0,
          -5,
          5,
          10,
          0,
          null
        ],
        "line": 112
      }
    ],
    "issues": [],
    "category": "food",
    "description": "七里香生意很好，乖乖排隊。",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/C5aLyfpQwgByWBBFA",
    "campus": "ccu"
  },
  {
    "id": "FOD006",
    "title": "大吃輪迴",
    "question": "天天吃大學附近餐，已經吃膩了",
    "choices": [
      {
        "id": "A",
        "label": "沒有機車，所以決定電腳衝一波。",
        "outcomes": [
          {
            "id": "A",
            "result": "回程的時候電腳沒電，踩回來的時候累得跟狗一樣。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -20,
              "social": 0,
              "stress": 15,
              "money": -200
            }
          }
        ],
        "raw": [
          "回程的時候電腳沒電，踩回來的時候累得跟狗一樣。",
          0,
          -20,
          0,
          15,
          -200,
          null
        ],
        "line": 113
      },
      {
        "id": "B",
        "label": "決定衝去台南吃飯",
        "outcomes": [
          {
            "id": "B",
            "result": "爽!",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 10,
              "stress": -15,
              "money": -700
            }
          }
        ],
        "raw": [
          "爽!",
          0,
          -5,
          10,
          -15,
          -700,
          null
        ],
        "line": 114
      },
      {
        "id": "C",
        "label": "叫媽媽每天煮飯送來給我",
        "outcomes": [
          {
            "id": "C",
            "result": "嗎的媽寶",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": -5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "嗎的媽寶",
          0,
          10,
          -5,
          -5,
          0,
          null
        ],
        "line": 115
      },
      {
        "id": "D",
        "label": "我是廚神🧑‍🍳決定自己下廚，告別外食人生。",
        "outcomes": [
          {
            "id": "D",
            "result": "成功研發中正限定黑暗料理",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 5,
              "money": -250
            }
          }
        ],
        "raw": [
          "成功研發中正限定黑暗料理",
          0,
          -5,
          0,
          5,
          -250,
          null
        ],
        "line": 116
      }
    ],
    "issues": [],
    "category": "food",
    "description": "吃膩大吃但沒有機車去別處",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "FOD007",
    "title": "仙草奶酪",
    "question": "滑脆看到別人po仙草奶酪",
    "choices": [
      {
        "id": "A",
        "label": "必須喝喝看吧!",
        "outcomes": [
          {
            "id": "A",
            "result": "從此成癮，一天一杯，沒喝到就裸奔校園一圈。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": -10,
              "money": -300
            }
          }
        ],
        "raw": [
          "從此成癮，一天一杯，沒喝到就裸奔校園一圈。",
          0,
          -5,
          0,
          -10,
          -300,
          null
        ],
        "line": 117
      },
      {
        "id": "B",
        "label": "我不喜歡跟風🫸",
        "outcomes": [
          {
            "id": "B",
            "result": "那你喜歡摳踢斯嗎？",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "那你喜歡摳踢斯嗎？",
          0,
          0,
          0,
          0,
          0,
          null
        ],
        "line": 118
      },
      {
        "id": "C",
        "label": "冬天必喝",
        "outcomes": [
          {
            "id": "C",
            "result": "跟첫눈（初雪）一樣冬天必聽榜",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -5,
              "money": -70
            }
          }
        ],
        "raw": [
          "跟첫눈（初雪）一樣冬天必聽榜",
          0,
          5,
          0,
          -5,
          -70,
          null
        ],
        "line": 119
      },
      {
        "id": "D",
        "label": "覺得伯伯好可愛",
        "outcomes": [
          {
            "id": "D",
            "result": "冬天沒人抱沒關係，你有伯伯。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "冬天沒人抱沒關係，你有伯伯。",
          0,
          0,
          5,
          -5,
          0,
          null
        ],
        "line": 120
      }
    ],
    "issues": [],
    "category": "food",
    "description": "冬季可觸發燒仙草與自助加料",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/X7FqTiacgHvf97mk8",
    "campus": "ccu"
  },
  {
    "id": "FOD008",
    "title": "可以可以地瓜球",
    "question": "看了「關於我轉生成為地瓜球這檔事」心滿意足，於是決定...",
    "choices": [
      {
        "id": "A",
        "label": "去買可以可以地瓜球吃",
        "outcomes": [
          {
            "id": "A",
            "result": "可以可以可以",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -5,
              "money": -60
            }
          }
        ],
        "raw": [
          "可以可以可以",
          0,
          5,
          0,
          -5,
          -60,
          null
        ],
        "line": 121
      },
      {
        "id": "B",
        "label": "自己在宿舍炸地瓜球",
        "outcomes": [
          {
            "id": "B",
            "result": "恭喜你把宿舍炸囉!少正正在來的路上😘",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -20,
              "social": -10,
              "stress": 25,
              "money": -2000
            }
          }
        ],
        "raw": [
          "恭喜你把宿舍炸囉!少正正在來的路上😘",
          0,
          -20,
          -10,
          25,
          -2000,
          null
        ],
        "line": 122
      },
      {
        "id": "C",
        "label": "對外宣布自己轉生成為地瓜球",
        "outcomes": [
          {
            "id": "C",
            "result": "從今天開始拒絕吃地瓜球，因為那是我的同類。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "從今天開始拒絕吃地瓜球，因為那是我的同類。",
          0,
          0,
          -5,
          -5,
          0,
          null
        ],
        "line": 123
      },
      {
        "id": "D",
        "label": "開始思考地瓜球能不能當寵物養",
        "outcomes": [
          {
            "id": "D",
            "result": "🐕‍🦺",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "🐕‍🦺",
          0,
          0,
          0,
          -5,
          0,
          null
        ],
        "line": 124
      }
    ],
    "issues": [],
    "category": "food",
    "description": "可口可口",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "FOD009",
    "title": "奶蛙",
    "question": "奶蛙大明星驚現在校園！",
    "choices": [
      {
        "id": "A",
        "label": "決定當私生飯把他綁到沒人知道的地方",
        "outcomes": [
          {
            "id": "A",
            "result": "你追TNT?",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "你追TNT?",
          0,
          0,
          0,
          0,
          0,
          null
        ],
        "line": 125
      },
      {
        "id": "B",
        "label": "一心一意只為拍他",
        "outcomes": [
          {
            "id": "B",
            "result": "Nothing ganna change your love to 奶娃",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "Nothing ganna change your love to 奶娃",
          0,
          0,
          0,
          0,
          0,
          null
        ],
        "line": 126
      },
      {
        "id": "C",
        "label": "約嗎?",
        "outcomes": [
          {
            "id": "C",
            "result": "想什麼，約KTV啦😙",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": -400
            }
          }
        ],
        "raw": [
          "想什麼，約KTV啦😙",
          0,
          0,
          0,
          0,
          -400,
          null
        ],
        "line": 127
      },
      {
        "id": "D",
        "label": "蛤？AI好醜",
        "outcomes": [
          {
            "id": "D",
            "result": "你才醜",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "你才醜",
          0,
          0,
          0,
          0,
          0,
          null
        ],
        "line": 128
      }
    ],
    "issues": [],
    "category": "food",
    "description": "跑了學校800圈，別人都找到奶龍了，但你還是找不到。",
    "rarity": "待定",
    "memo": "奶娃」其實就是網路迷因「奶蛙」（也有人叫它「流動奶龍」）的諧音或常見誤寫，指的是一隻黃色、圓滾滾、表情呆滯又神似青蛙的抽象網路角色。https://baike.baidu.com/item/奶蛙/69649754",
    "campus": "ccu"
  },
  {
    "id": "SOC001",
    "title": "宿營流感危機",
    "question": "聽說宿營可以脫單，而且不去會後悔一輩子，這時你會?",
    "choices": [
      {
        "id": "A",
        "label": "去！哪次不去！",
        "outcomes": [
          {
            "id": "A1",
            "result": "發現去完你還是一個新朋友都沒有，甚至認不出自己的小組員。",
            "probability": 25.0,
            "effects": {
              "academics": 0,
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
              "academics": 0,
              "energy": -20.0,
              "social": -20.0,
              "stress": 20.0,
              "money": -2800.0
            }
          },
          {
            "id": "A3",
            "result": "認識很多朋友，天天出去嗨。",
            "probability": 20.0,
            "effects": {
              "academics": 0,
              "social": 20.0,
              "money": -2500.0
            }
          },
          {
            "id": "A4",
            "result": "恭喜你觀賞到學長的法式舌吻，他們結婚的時候記得來🥰",
            "probability": 15.0,
            "effects": {
              "academics": 0,
              "energy": -30.0,
              "stress": 30.0,
              "money": -2500.0
            }
          }
        ],
        "raw": [
          "結果 ID：A1\n結果描述：發現去完你還是一個新朋友都沒有，甚至認不出自己的小組員。\n機率：25%\n\n結果 ID：A2\n結果描述：恭喜你🥳確診A流，在宿舍躺了一個禮拜還沒好，真是可喜可賀👏\n機率：40%\n\n結果 ID：A3\n結果描述：認識很多朋友，天天出去嗨。\n機率：20%\n\n結果 ID：A4\n結果描述：恭喜你觀賞到學長的法式舌吻，他們結婚的時候記得來🥰\n機率：15%",
          0,
          "A1: -20\nA2: -20\nA4: -30",
          "A1: -20\nA2: -20\nA3: +20",
          "A1: +20\nA2: +20\nA4: +30",
          "A1: -2500\nA2: -2800\nA3: -2500\nA4: -2500",
          null
        ],
        "line": 176
      },
      {
        "id": "B",
        "label": "不了不了，我獨美。",
        "outcomes": [
          {
            "id": "B",
            "result": "真聰明，其實沒去也是個好選擇！",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": -5,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "真聰明，其實沒去也是個好選擇！",
          0,
          5,
          -5,
          -10,
          0,
          null
        ],
        "line": 177
      }
    ],
    "issues": [],
    "category": "social",
    "description": "群聚感染，幾乎一半的人都得流感，那個禮拜的限動，大家都在看醫生，根本災難。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "SOC002",
    "title": "久聚",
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
              "academics": -30,
              "energy": -15,
              "social": 15,
              "stress": -5,
              "money": -500
            }
          }
        ],
        "raw": [
          "明天小考直接睡過頭",
          -30,
          -15,
          15,
          -5,
          -500,
          null
        ],
        "line": 178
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
              "academics": -30,
              "energy": 5,
              "social": -5,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "明天小考直接睡過頭",
          -30,
          5,
          -5,
          5,
          0,
          null
        ],
        "line": 179
      }
    ],
    "issues": [],
    "category": "social",
    "description": "這是喝酒的地方，可以邊喝邊唱還有桌遊，氣氛很好。",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/4TKB9uDM2FhbxU7fA",
    "campus": "ccu"
  },
  {
    "id": "SOC003",
    "title": "社團招募",
    "question": "在社團展看到感興趣的是...",
    "choices": [
      {
        "id": "A",
        "label": "有趣的社團決定參加",
        "outcomes": [
          {
            "id": "A",
            "result": "儲幹一直缺人，社長決定把你一輩子關在社團做事。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -10,
              "social": 20,
              "stress": 10,
              "money": -500
            }
          }
        ],
        "raw": [
          "儲幹一直缺人，社長決定把你一輩子關在社團做事。",
          0,
          -10,
          20,
          10,
          -500,
          null
        ],
        "line": 180
      },
      {
        "id": "B",
        "label": "對社團學長姐一見鍾情",
        "outcomes": [
          {
            "id": "B",
            "result": "偶像劇看太多",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 5,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "偶像劇看太多",
          0,
          0,
          5,
          5,
          0,
          null
        ],
        "line": 181
      },
      {
        "id": "C",
        "label": "交不到朋友的人才去社團！",
        "outcomes": [
          {
            "id": "C",
            "result": "所以你去了",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 15,
              "stress": -5,
              "money": -500
            }
          }
        ],
        "raw": [
          "所以你去了",
          0,
          -5,
          15,
          -5,
          -500,
          null
        ],
        "line": 182
      }
    ],
    "issues": [],
    "category": "social",
    "description": "選擇加入社團",
    "rarity": "待定",
    "memo": "社團展跟IG帳號可以看到不同社團的有趣內容。",
    "campus": "ccu"
  },
  {
    "id": "SOC004",
    "title": "鳳凰大道野餐",
    "question": "走在鳳凰大道上，轉頭看到旁邊有片大草坪",
    "choices": [
      {
        "id": "A",
        "label": "決定去野餐",
        "outcomes": [
          {
            "id": "A",
            "result": "有夠chill",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 10,
              "stress": -10,
              "money": -250
            }
          }
        ],
        "raw": [
          "有夠chill",
          0,
          5,
          10,
          -10,
          -250,
          null
        ],
        "line": 183
      },
      {
        "id": "B",
        "label": "決定去吃看看草坪是不是鳳梨口味",
        "outcomes": [
          {
            "id": "B",
            "result": "果然是鳳梨大學",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "果然是鳳梨大學",
          0,
          -5,
          0,
          0,
          0,
          null
        ],
        "line": 184
      },
      {
        "id": "C",
        "label": "躺地上",
        "outcomes": [
          {
            "id": "C",
            "result": "睡著後，穿越回學測/分科填志願，成功逃離中正。",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": 10,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "睡著後，穿越回學測/分科填志願，成功逃離中正。",
          -5,
          10,
          0,
          -10,
          0,
          null
        ],
        "line": 185
      },
      {
        "id": "D",
        "label": "拍婚紗",
        "outcomes": [
          {
            "id": "D",
            "result": "跟奶娃結嗎？",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 5,
              "stress": -5,
              "money": -1000
            }
          }
        ],
        "raw": [
          "跟奶娃結嗎？",
          0,
          0,
          5,
          -5,
          -1000,
          null
        ],
        "line": 186
      }
    ],
    "issues": [],
    "category": "social",
    "description": "在圖書館前斜坡草地野餐看風景",
    "rarity": "待定",
    "memo": "https://maps.app.goo.gl/XrFbKJ8gdgHypWdf8",
    "campus": "ccu"
  },
  {
    "id": "SOC005",
    "title": "露天電影院",
    "question": "從圖書館出來看到前方在辦露天電影院活動",
    "choices": [
      {
        "id": "A",
        "label": "找個舒服的角落，享受一個人的電影時光。",
        "outcomes": [
          {
            "id": "A",
            "result": "愛上中正💗沒你不行💍",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "愛上中正💗沒你不行💍",
          0,
          5,
          0,
          -10,
          0,
          null
        ],
        "line": 187
      },
      {
        "id": "B",
        "label": "邀請旁邊落單的同學一起看",
        "outcomes": [
          {
            "id": "B",
            "result": "結果他在等他朋友，只有你是落單仔，哈哈😝",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "結果他在等他朋友，只有你是落單仔，哈哈😝",
          0,
          0,
          -5,
          5,
          0,
          null
        ],
        "line": 188
      },
      {
        "id": "C",
        "label": "邀曖昧對象一起看",
        "outcomes": [
          {
            "id": "C",
            "result": "你哪有那種東西？🫤",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "你哪有那種東西？🫤",
          0,
          0,
          -5,
          10,
          0,
          null
        ],
        "line": 189
      },
      {
        "id": "D",
        "label": "躺在那邊睡覺",
        "outcomes": [
          {
            "id": "D",
            "result": "醒來發現其他人都走光了，剩你一個。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": -5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "醒來發現其他人都走光了，剩你一個。",
          0,
          10,
          -5,
          -5,
          0,
          null
        ],
        "line": 190
      }
    ],
    "issues": [],
    "category": "social",
    "description": "幸運地觸發了在圖書館前看電影的活動",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "SOC006",
    "title": "30元高爾夫",
    "question": "感覺身體快散架了，想保持身體健康",
    "choices": [
      {
        "id": "A",
        "label": "打開Youtube做健康操",
        "outcomes": [
          {
            "id": "A",
            "result": "身體健康精神好，規律運動不可少，沒事常做健康操，全身運動功效好。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 15,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "身體健康精神好，規律運動不可少，沒事常做健康操，全身運動功效好。",
          0,
          15,
          0,
          -10,
          0,
          null
        ],
        "line": 191
      },
      {
        "id": "B",
        "label": "去打高爾夫球",
        "outcomes": [
          {
            "id": "B",
            "result": "沒想到遇到金主，你被包養了。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 15,
              "stress": -15,
              "money": -500
            },
            "directEnding": {
              "ending_id": "SOC006-B",
              "text": "沒想到遇到金主，你被包養了🥳"
            }
          }
        ],
        "raw": [
          "沒想到遇到金主，你被包養了。",
          0,
          10,
          15,
          -15,
          -500,
          "沒想到遇到金主，你被包養了🥳"
        ],
        "line": 192
      },
      {
        "id": "C",
        "label": "想說明天再開始，然後這學期就過完了。",
        "outcomes": [
          {
            "id": "C",
            "result": "這是你除了單身外堅持過最久的事欸😇",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -10,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "這是你除了單身外堅持過最久的事欸😇",
          0,
          -10,
          0,
          5,
          0,
          null
        ],
        "line": 193
      },
      {
        "id": "D",
        "label": "騙你的，我有拖延症。",
        "outcomes": [
          {
            "id": "D",
            "result": "欸，我也。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "欸，我也。",
          0,
          -5,
          0,
          5,
          0,
          null
        ],
        "line": 194
      }
    ],
    "issues": [],
    "category": "social",
    "description": "花費30元體驗打一籃高爾夫球",
    "rarity": "待定",
    "memo": "太陽下山有機率能看到美麗天空！租桿每支20元",
    "campus": "ccu"
  },
  {
    "id": "SOC007",
    "title": "夜衝阿里山",
    "question": "想體驗一把青春跟朋友凌晨去看日出",
    "choices": [
      {
        "id": "A",
        "label": "夜衝阿里山",
        "outcomes": [
          {
            "id": "A",
            "result": "哪次不衝，對吧。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -15,
              "social": 15,
              "stress": -15,
              "money": -600
            }
          }
        ],
        "raw": [
          "哪次不衝，對吧。",
          0,
          -15,
          15,
          -15,
          -600,
          null
        ],
        "line": 195
      },
      {
        "id": "B",
        "label": "算了算了，明天早八。",
        "outcomes": [
          {
            "id": "B",
            "result": "親愛的，你很沒料喔。",
            "probability": 100,
            "effects": {
              "academics": 5,
              "energy": 10,
              "social": -5,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "親愛的，你很沒料喔。",
          5,
          10,
          -5,
          0,
          0,
          null
        ],
        "line": 196
      },
      {
        "id": "C",
        "label": "叫朋友載我去，我在後座睡。",
        "outcomes": [
          {
            "id": "C",
            "result": "缺德，難怪你沒朋友👿",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": -5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "缺德，難怪你沒朋友👿",
          0,
          5,
          -5,
          -5,
          0,
          null
        ],
        "line": 197
      },
      {
        "id": "D",
        "label": "我沒朋友",
        "outcomes": [
          {
            "id": "D",
            "result": "你跟lover一起❤️",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -10,
              "stress": 5
            }
          }
        ],
        "raw": [
          "你跟lover一起❤️",
          0,
          0,
          -10,
          5,
          null,
          null
        ],
        "line": 198
      }
    ],
    "issues": [],
    "category": "social",
    "description": "半夜出發看日出",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "SOC008",
    "title": "愛情大草原",
    "question": "看到消息說今天晚上有流星",
    "choices": [
      {
        "id": "A",
        "label": "揪阿，操場。",
        "outcomes": [
          {
            "id": "A",
            "result": "看到7顆星星，願望都會實現。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 15,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "看到7顆星星，願望都會實現。",
          0,
          -5,
          15,
          -10,
          0,
          null
        ],
        "line": 199
      },
      {
        "id": "B",
        "label": "我要睡覺",
        "outcomes": [
          {
            "id": "B",
            "result": "乖寶寶不熬夜的",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 15,
              "social": -5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "乖寶寶不熬夜的",
          0,
          15,
          -5,
          -5,
          0,
          null
        ],
        "line": 200
      },
      {
        "id": "C",
        "label": "揪喜歡的人",
        "outcomes": [
          {
            "id": "C",
            "result": "告白告白，一定可以成功的。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 20,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "告白告白，一定可以成功的。",
          0,
          -5,
          20,
          -10,
          0,
          null
        ],
        "line": 201
      },
      {
        "id": "D",
        "label": "必須是垃圾橋",
        "outcomes": [
          {
            "id": "D",
            "result": "回家而已老熟了",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "回家而已老熟了",
          0,
          -5,
          5,
          -5,
          0,
          null
        ],
        "line": 202
      }
    ],
    "issues": [],
    "category": "social",
    "description": "前往愛情大草原看流星",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "SOC009",
    "title": "戀愛學分零分",
    "question": "系上活動要集體拍照了",
    "choices": [
      {
        "id": "A",
        "label": "比閃電手勢並喊「中正電機，創造奇蹟」",
        "outcomes": [
          {
            "id": "A",
            "result": "不管我是什麼系，反正出事找電機系😘",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 10,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "不管我是什麼系，反正出事找電機系😘",
          0,
          0,
          10,
          -5,
          0,
          null
        ],
        "line": 203
      },
      {
        "id": "B",
        "label": "比C",
        "outcomes": [
          {
            "id": "B",
            "result": "我們是資工系的狗，耶!!!!!!!!!!🫩🫩🫩",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 10,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "我們是資工系的狗，耶!!!!!!!!!!🫩🫩🫩",
          0,
          0,
          10,
          -5,
          0,
          null
        ],
        "line": 204
      },
      {
        "id": "C",
        "label": "正解",
        "outcomes": [
          {
            "id": "C",
            "result": "5678",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 10,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "5678",
          0,
          0,
          10,
          -5,
          0,
          null
        ],
        "line": 205
      },
      {
        "id": "D",
        "label": "系上有活動?",
        "outcomes": [
          {
            "id": "D",
            "result": "要這樣不關心大家??????",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -10,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "要這樣不關心大家??????",
          0,
          0,
          -10,
          5,
          0,
          null
        ],
        "line": 206
      }
    ],
    "issues": [],
    "category": "social",
    "description": "可以吃",
    "rarity": "待定",
    "memo": "要認真負責呦",
    "campus": "ccu"
  },
  {
    "id": "SOC010",
    "title": "中正電機創造奇蹟",
    "question": "家聚約好去91唱歌，因為很便宜",
    "choices": [
      {
        "id": "A",
        "label": "只能像一朵向日葵，在夜裏默默地堅持。",
        "outcomes": [
          {
            "id": "A",
            "result": "by藍又時",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 10,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "by藍又時",
          0,
          -5,
          10,
          -10,
          0,
          null
        ],
        "line": 207
      },
      {
        "id": "B",
        "label": "Baby you light up my world like nobody else~",
        "outcomes": [
          {
            "id": "B",
            "result": "by One Direction",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 10,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "by One Direction",
          0,
          -5,
          10,
          -10,
          0,
          null
        ],
        "line": 208
      },
      {
        "id": "C",
        "label": "跟著我左手右手一個慢動作~HA~",
        "outcomes": [
          {
            "id": "C",
            "result": "是不是你的童年，TFBOYS😏",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 10,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "是不是你的童年，TFBOYS😏",
          0,
          -5,
          10,
          -10,
          0,
          null
        ],
        "line": 209
      },
      {
        "id": "D",
        "label": "Tell me why , Ain't nothin' but a heartache~",
        "outcomes": [
          {
            "id": "D",
            "result": "by Backstreet Boys",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 10,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "by Backstreet Boys",
          0,
          -5,
          10,
          -10,
          0,
          null
        ],
        "line": 210
      }
    ],
    "issues": [],
    "category": "social",
    "description": "宿營口號，我們是資工系宿營，但我們的口號和電機系有關。",
    "rarity": "待定",
    "memo": "有事找電機><",
    "campus": "ccu"
  },
  {
    "id": "SPE001",
    "title": "喝醉走進鳳梨田",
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
              "academics": -20,
              "energy": 20,
              "social": 20,
              "stress": -15,
              "money": 0
            }
          }
        ],
        "raw": [
          "是誰住在深海的鳳梨田? 海綿寶寶",
          -20,
          20,
          20,
          -15,
          0,
          null
        ],
        "line": 211
      },
      {
        "id": "B",
        "label": "把朋友以為是曖昧對象，瘋狂告白。",
        "outcomes": [
          {
            "id": "B",
            "result": "被朋友發到脆上公審，廣為流傳，路上看到的人都會學一下。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": -30,
              "stress": 30,
              "money": 0
            }
          }
        ],
        "raw": [
          "被朋友發到脆上公審，廣為流傳，路上看到的人都會學一下。",
          0,
          -5,
          -30,
          30,
          0,
          null
        ],
        "line": 212
      },
      {
        "id": "C",
        "label": "跟朋友說自己已經轉生成地瓜球，人生沒有煩惱。",
        "outcomes": [
          {
            "id": "C",
            "result": "被做成地瓜球",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -10,
              "money": 0
            },
            "directEnding": {
              "ending_id": "SPE001-C",
              "text": "恭喜你變成了一顆炙手可熱的地瓜球🍠，你是地瓜球界的新星😋"
            }
          }
        ],
        "raw": [
          "被做成地瓜球",
          0,
          0,
          0,
          -10,
          0,
          "恭喜你變成了一顆炙手可熱的地瓜球🍠，你是地瓜球界的新星😋"
        ],
        "line": 213
      },
      {
        "id": "D",
        "label": "跑到路邊狂吐，和小新一起睡覺。",
        "outcomes": [
          {
            "id": "D",
            "result": "早上起床發現身上有小新的尿尿",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -20,
              "social": 0,
              "stress": 20,
              "money": 0
            }
          }
        ],
        "raw": [
          "早上起床發現身上有小新的尿尿",
          0,
          -20,
          0,
          20,
          0,
          null
        ],
        "line": 214
      }
    ],
    "issues": [],
    "category": "special",
    "description": "是誰住在深海的鳳梨田? 海綿寶寶",
    "rarity": "待定",
    "memo": "是誰住在深海的大鳳梨裡",
    "campus": "ccu"
  },
  {
    "id": "SPE002",
    "title": "麻將學分修滿",
    "question": "朋友約打麻將",
    "choices": [
      {
        "id": "A",
        "label": "從此愛上，每天狂打。",
        "outcomes": [
          {
            "id": "A",
            "result": "恭喜你修滿麻將學分，但必修學分全被當，再留一年吧寶貝😚--by少正",
            "probability": 100,
            "effects": {
              "academics": -20,
              "energy": -10,
              "social": 30,
              "stress": 30,
              "money": -500
            }
          }
        ],
        "raw": [
          "恭喜你修滿麻將學分，但必修學分全被當，再留一年吧寶貝😚--by少正",
          -20,
          -10,
          30,
          30,
          -500,
          null
        ],
        "line": 215
      },
      {
        "id": "B",
        "label": "拒絕朋友，在家卷。",
        "outcomes": [
          {
            "id": "B",
            "result": "你朋友覺得你沒料，跟你絕交。",
            "probability": 100,
            "effects": {
              "academics": 20,
              "energy": -5,
              "social": -30,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "你朋友覺得你沒料，跟你絕交。",
          20,
          -5,
          -30,
          10,
          0,
          null
        ],
        "line": 216
      },
      {
        "id": "C",
        "label": "拒絕，在家偷卷，然後嗆朋友都不揪自己。",
        "outcomes": [
          {
            "id": "C",
            "result": "神人",
            "probability": 100,
            "effects": {
              "academics": 30,
              "energy": 0,
              "social": -20,
              "stress": 0,
              "money": 0
            }
          }
        ],
        "raw": [
          "神人",
          30,
          0,
          -20,
          0,
          0,
          null
        ],
        "line": 217
      },
      {
        "id": "D",
        "label": "答應，但在喝酒的時候還在偷卷。",
        "outcomes": [
          {
            "id": "D",
            "result": "欸你很解",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -20,
              "social": 20,
              "stress": 20,
              "money": -200
            }
          }
        ],
        "raw": [
          "欸你很解",
          0,
          -20,
          20,
          20,
          -200,
          null
        ],
        "line": 218
      }
    ],
    "issues": [],
    "category": "special",
    "description": "感覺之後失業可以來中正旁邊開麻將館，很賺。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "SPE005",
    "title": "便秘了💩",
    "question": "便秘了💩",
    "choices": [
      {
        "id": "A",
        "label": "查看原因",
        "outcomes": [
          {
            "id": "A",
            "result": "來中正沒幾餐有菜🥬",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "來中正沒幾餐有菜🥬",
          0,
          -5,
          0,
          5,
          0,
          null
        ],
        "line": 219
      },
      {
        "id": "B",
        "label": "喝過期牛奶",
        "outcomes": [
          {
            "id": "B",
            "result": "炸屎廁所塞住了",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -20,
              "social": 0,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "炸屎廁所塞住了",
          0,
          -20,
          0,
          15,
          0,
          null
        ],
        "line": 220
      },
      {
        "id": "C",
        "label": "灌腸",
        "outcomes": [
          {
            "id": "C",
            "result": "很爽",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": -5,
              "money": -150
            }
          }
        ],
        "raw": [
          "很爽",
          0,
          -5,
          0,
          -5,
          -150,
          null
        ],
        "line": 221
      },
      {
        "id": "D",
        "label": "找朋友幫你加油",
        "outcomes": [
          {
            "id": "D",
            "result": "他們在廁所外面放TWICE的cheer up給你聽",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 10,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "他們在廁所外面放TWICE的cheer up給你聽",
          0,
          0,
          10,
          -5,
          0,
          null
        ],
        "line": 222
      }
    ],
    "issues": [],
    "category": "special",
    "description": "來中正都吃不到菜",
    "rarity": null,
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "TRA001",
    "title": "電動車沒電",
    "question": "昨晚在91唱歌唱太嗨，忘記充電動車，結果隔天電動車沒電，你打算...",
    "choices": [
      {
        "id": "A",
        "label": "算了，不翹課怎麼叫大學生呢，繼續睡。",
        "outcomes": [
          {
            "id": "A",
            "result": "哈老師今天點這學期的唯一一次點名",
            "probability": 100,
            "effects": {
              "academics": -5,
              "energy": 10,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "哈老師今天點這學期的唯一一次點名",
          -5,
          10,
          0,
          5,
          0,
          null
        ],
        "line": 129
      },
      {
        "id": "B",
        "label": "我超乖，怎麼可以翹課!狂奔去教室。",
        "outcomes": [
          {
            "id": "B",
            "result": "結果你還是遲到，而且又累又渴快熱死。",
            "probability": 100,
            "effects": {
              "academics": 5,
              "energy": -15,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "結果你還是遲到，而且又累又渴快熱死。",
          5,
          -15,
          0,
          5,
          0,
          null
        ],
        "line": 130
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
              "academics": -5,
              "energy": -5,
              "stress": 15.0,
              "money": 0.0
            }
          },
          {
            "id": "C2",
            "result": "朋友狂奔來找你，但他也遲到了，所以爆打你一頓。",
            "probability": 50.0,
            "effects": {
              "academics": -5,
              "energy": -5,
              "social": -20.0,
              "money": 0.0
            }
          }
        ],
        "raw": [
          "結果 ID：C1\n結果描述：沒朋友call不到\n機率：50%\n\n結果 ID：C2\n結果描述：朋友狂奔來找你，但他也遲到了，所以爆打你一頓。\n機率：50%",
          -5,
          -5,
          "C2-20",
          "C1+15",
          "C1: 0\nC2: 0",
          null
        ],
        "line": 131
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
              "academics": -10,
              "energy": 15,
              "social": 0,
              "stress": 0,
              "money": -100
            }
          }
        ],
        "raw": [
          "123好ㄘ",
          -10,
          15,
          0,
          0,
          -100,
          null
        ],
        "line": 132
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "走20分鐘的路去上課，然後太陽超大，還要爬坡。",
    "rarity": "待定",
    "memo": "記得時刻檢查電動車電量",
    "campus": "ccu"
  },
  {
    "id": "TRA002",
    "title": "公車一小時一班",
    "question": "公車一小時一班，你到公車站發現公車剛好開走，你選擇...",
    "choices": [
      {
        "id": "A",
        "label": "哈怎樣我錢多，搭UBER。",
        "outcomes": [
          {
            "id": "A",
            "result": "爽爛，計程車司機跟你大聊年輕經歷。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 10,
              "stress": -5,
              "money": -350
            }
          }
        ],
        "raw": [
          "爽爛，計程車司機跟你大聊年輕經歷。",
          0,
          5,
          10,
          -5,
          -350,
          null
        ],
        "line": 133
      },
      {
        "id": "B",
        "label": "破中正，繼續等。",
        "outcomes": [
          {
            "id": "B1",
            "result": "滑了一個小時的手機，脖子超酸但還是等到了公車。",
            "probability": 50.0,
            "effects": {
              "academics": 0,
              "energy": -10.0,
              "social": 0,
              "stress": 15,
              "money": -40.0
            }
          },
          {
            "id": "B2",
            "result": "發現站錯站，強制搭UBER。",
            "probability": 50.0,
            "effects": {
              "academics": 0,
              "energy": -15.0,
              "social": 0,
              "stress": 15,
              "money": -350.0
            }
          }
        ],
        "raw": [
          "結果 ID：B1\n結果描述：滑了一個小時的手機，脖子超酸但還是等到了公車。\n機率：50%\n\n結果 ID：B2\n結果描述：發現站錯站，強制搭UBER。\n機率：50%",
          0,
          "B1: -10\nB2: -15",
          0,
          15,
          "B1: -40\nB2: -350",
          null
        ],
        "line": 134
      },
      {
        "id": "C",
        "label": "展現友誼的時刻，把同學當UBER。",
        "outcomes": [
          {
            "id": "C",
            "result": "之後同學會一直叫你請客",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 5,
              "stress": 5,
              "money": -150
            }
          }
        ],
        "raw": [
          "之後同學會一直叫你請客",
          0,
          5,
          5,
          5,
          -150,
          null
        ],
        "line": 135
      },
      {
        "id": "D",
        "label": "騎電腳下山，自己奔赴火車站。",
        "outcomes": [
          {
            "id": "D",
            "result": "與命運對抗，有可能遇到危險。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -10,
              "social": 0,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "與命運對抗，有可能遇到危險。",
          0,
          -10,
          0,
          10,
          0,
          null
        ],
        "line": 136
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "錯過公車，還要再等一小時，然後禮拜五還要排超長的隊回家，人公車上還要人擠人，然後遇到連假根本痛苦。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "TRA003",
    "title": "去上課的路上，遇到電動車三貼猴子",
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
              "academics": 0,
              "energy": -10,
              "social": 5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "對方要跟你尬車",
          0,
          -10,
          5,
          -5,
          0,
          null
        ],
        "line": 137
      },
      {
        "id": "B",
        "label": "我也要加1",
        "outcomes": [
          {
            "id": "B",
            "result": "坐前面籃子，體驗四貼後的翻車大禮包。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -25,
              "social": 5,
              "stress": 15,
              "money": -800
            }
          }
        ],
        "raw": [
          "坐前面籃子，體驗四貼後的翻車大禮包。",
          0,
          -25,
          5,
          15,
          -800,
          null
        ],
        "line": 138
      },
      {
        "id": "C",
        "label": "覺得有料，當天回去跟同學嘗試。",
        "outcomes": [
          {
            "id": "C",
            "result": "乾摔死，甩尾翻車。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -25,
              "social": 5,
              "stress": 15,
              "money": -800
            }
          }
        ],
        "raw": [
          "乾摔死，甩尾翻車。",
          0,
          -25,
          5,
          15,
          -800,
          null
        ],
        "line": 139
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "我以為這裡是中正不是中山大學",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "TRA004",
    "title": "摔車",
    "question": "趕課的路上，被三寶撞到不小心摔車",
    "choices": [
      {
        "id": "A",
        "label": "去大林慈濟",
        "outcomes": [
          {
            "id": "A",
            "result": "去急診等很久才輪到你，還花一堆錢。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -10,
              "social": 0,
              "stress": 10,
              "money": -1200
            }
          }
        ],
        "raw": [
          "去急診等很久才輪到你，還花一堆錢。",
          0,
          -10,
          0,
          10,
          -1200,
          null
        ],
        "line": 140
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
              "academics": -10,
              "energy": 10,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "心無負擔的爽睡一天",
          -10,
          10,
          0,
          -10,
          0,
          null
        ],
        "line": 141
      },
      {
        "id": "C",
        "label": "好巧我也是三寶",
        "outcomes": [
          {
            "id": "C",
            "result": "你贏得了三寶比賽，但被發到脆上公審。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": -20,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "你贏得了三寶比賽，但被發到脆上公審。",
          0,
          -5,
          -20,
          15,
          0,
          null
        ],
        "line": 142
      },
      {
        "id": "D",
        "label": "心理os:乾~%$#@，甚麼時候禁電腳。",
        "outcomes": [
          {
            "id": "D",
            "result": "發脆公審，引發熱烈關注。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 20,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "發脆公審，引發熱烈關注。",
          0,
          0,
          20,
          15,
          0,
          null
        ],
        "line": 143
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "很趕著要去點名，結果直接被三寶搞到大摔車，只能去大林慈濟。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "TRA005",
    "title": "車證",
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
              "academics": 0,
              "energy": 0,
              "social": 20,
              "stress": 0,
              "money": -50
            }
          }
        ],
        "raw": [
          "還是辦了車證",
          0,
          0,
          20,
          0,
          -50,
          null
        ],
        "line": 144
      },
      {
        "id": "B",
        "label": "問一下辦完可不可以抵一學分",
        "outcomes": [
          {
            "id": "B",
            "result": "哈哈，怎麼可能，做什麼美夢，再吵繳一百。",
            "probability": 100,
            "effects": {
              "academics": -10,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": -100
            }
          }
        ],
        "raw": [
          "哈哈，怎麼可能，做什麼美夢，再吵繳一百。",
          -10,
          0,
          0,
          0,
          -100,
          null
        ],
        "line": 145
      },
      {
        "id": "C",
        "label": "「校長親自關心我的車，好暈。」開始腦補偶像劇。",
        "outcomes": [
          {
            "id": "C",
            "result": "聽到要50元後，直接下船，解掉。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 20,
              "money": -50
            }
          }
        ],
        "raw": [
          "聽到要50元後，直接下船，解掉。",
          0,
          0,
          0,
          20,
          -50,
          null
        ],
        "line": 146
      },
      {
        "id": "D",
        "label": "乖乖繳交50元",
        "outcomes": [
          {
            "id": "D",
            "result": "本來月底就沒錢，媽的還被罰，只能每天去白嫖免費鳳梨酥。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 15,
              "money": -50
            }
          }
        ],
        "raw": [
          "本來月底就沒錢，媽的還被罰，只能每天去白嫖免費鳳梨酥。",
          0,
          0,
          0,
          15,
          -50,
          null
        ],
        "line": 147
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "被少正(中正校長)抓車證，沒辦車證在校門口被警衛攔截，被強制補辦(辦一張50元)，差評。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "TRA006",
    "title": "上下課交通地獄",
    "question": "上下課時，經過車流量超大的中正交通地獄，你會?",
    "choices": [
      {
        "id": "A",
        "label": "閃啦！閃啦！撞到不負責喔！",
        "outcomes": [
          {
            "id": "A",
            "result": "大家都覺得你是瘋子，所以默默讓開，你順利通過。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -10,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "大家都覺得你是瘋子，所以默默讓開，你順利通過。",
          0,
          0,
          -10,
          10,
          0,
          null
        ],
        "line": 148
      },
      {
        "id": "B",
        "label": "小心翼翼的避開，瘋狂向別人道歉。",
        "outcomes": [
          {
            "id": "B",
            "result": "沒想到你才是那個亂源，後面的人都在翻你白眼。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": 10,
              "money": 0
            }
          }
        ],
        "raw": [
          "沒想到你才是那個亂源，後面的人都在翻你白眼。",
          0,
          0,
          -5,
          10,
          0,
          null
        ],
        "line": 149
      },
      {
        "id": "C",
        "label": "完全沒遇過，因為根本沒去上過課😍",
        "outcomes": [
          {
            "id": "C",
            "result": "那你期中可能會出車禍",
            "probability": 100,
            "effects": {
              "academics": -15,
              "energy": 10,
              "social": -5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "那你期中可能會出車禍",
          -15,
          10,
          -5,
          -5,
          0,
          null
        ],
        "line": 150
      },
      {
        "id": "D",
        "label": "飆一堆髒話",
        "outcomes": [
          {
            "id": "D",
            "result": "雖然你很不爽但你活下來了",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "雖然你很不爽但你活下來了",
          0,
          0,
          -5,
          -5,
          0,
          null
        ],
        "line": 151
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "尖峰時間校園車流混亂",
    "rarity": "待定",
    "memo": "老師再見，小朋友再見，大家明天ＯＯ見",
    "campus": "ccu"
  },
  {
    "id": "TRA007",
    "title": "鬼切三寶",
    "question": "騎車時遇到鬼切三寶，突然的出現你會?",
    "choices": [
      {
        "id": "A",
        "label": "我才是最強三寶，跟著鬼切。",
        "outcomes": [
          {
            "id": "A",
            "result": "警察最喜歡你這種可以加業績的",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": -10,
              "stress": 15,
              "money": -1200
            }
          }
        ],
        "raw": [
          "警察最喜歡你這種可以加業績的",
          0,
          -5,
          -10,
          15,
          -1200,
          null
        ],
        "line": 152
      },
      {
        "id": "B",
        "label": "「這位是用意念在打方向燈嗎？」，邊罵邊保持距離。",
        "outcomes": [
          {
            "id": "B",
            "result": "你變成車神",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "你變成車神",
          0,
          0,
          0,
          -5,
          0,
          null
        ],
        "line": 153
      },
      {
        "id": "C",
        "label": "媽呀大姐/大哥，先不要讓我登出這個世界好嗎?💅",
        "outcomes": [
          {
            "id": "C",
            "result": "安全抵達目的地",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "安全抵達目的地",
          0,
          0,
          0,
          -5,
          0,
          null
        ],
        "line": 154
      },
      {
        "id": "D",
        "label": "騎去嗆他",
        "outcomes": [
          {
            "id": "D",
            "result": "乾超爽",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": -10,
              "money": 0
            }
          }
        ],
        "raw": [
          "乾超爽",
          0,
          0,
          -5,
          -10,
          0,
          null
        ],
        "line": 155
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "遇到突然鬼切或未戴安全帽的路人",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "TRA008",
    "title": "裝飾用紅綠燈",
    "question": "騎到校門口遇到有人無視紅燈直接騎過去",
    "choices": [
      {
        "id": "A",
        "label": "???阿不揪喔，我也要，也直接騎過去。",
        "outcomes": [
          {
            "id": "A",
            "result": "你被車撞，重傷進急診。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -30,
              "social": 0,
              "stress": 25,
              "money": -2500
            }
          }
        ],
        "raw": [
          "你被車撞，重傷進急診。",
          0,
          -30,
          0,
          25,
          -2500,
          null
        ],
        "line": 156
      },
      {
        "id": "B",
        "label": "小新到你旁邊說: 狗都比你會看馬路",
        "outcomes": [
          {
            "id": "B",
            "result": "被聽到，所以被爆打一頓，大林慈濟報到。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -25,
              "social": -10,
              "stress": 20,
              "money": -1000
            }
          }
        ],
        "raw": [
          "被聽到，所以被爆打一頓，大林慈濟報到。",
          0,
          -25,
          -10,
          20,
          -1000,
          null
        ],
        "line": 157
      },
      {
        "id": "C",
        "label": "果然是嘉義，紅綠燈都是裝飾品。",
        "outcomes": [
          {
            "id": "C",
            "result": "於是你開始學怎麼變成一個嘉義人",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "於是你開始學怎麼變成一個嘉義人",
          0,
          0,
          0,
          5,
          0,
          null
        ],
        "line": 158
      },
      {
        "id": "D",
        "label": "「算了啦，我還想活著畢業。」等綠燈再走。",
        "outcomes": [
          {
            "id": "D",
            "result": "被後面的叭，他也想超車。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "被後面的叭，他也想超車。",
          0,
          0,
          0,
          5,
          0,
          null
        ],
        "line": 159
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "校門口有人無視紅燈",
    "rarity": "待定",
    "memo": "注意安全呦！！！",
    "campus": "ccu"
  },
  {
    "id": "TRA009",
    "title": "深夜無號誌",
    "question": "午夜騎車發現沒有交通號誌",
    "choices": [
      {
        "id": "A",
        "label": "爽啦，衝衝衝衝衝。",
        "outcomes": [
          {
            "id": "A",
            "result": "要確欸，真的有可能被撞死。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "要確欸，真的有可能被撞死。",
          0,
          -5,
          0,
          15,
          0,
          null
        ],
        "line": 160
      },
      {
        "id": "B",
        "label": "左看右看上看下看後再出發",
        "outcomes": [
          {
            "id": "B",
            "result": "安全safe👌",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "安全safe👌",
          0,
          0,
          0,
          -5,
          0,
          null
        ],
        "line": 161
      },
      {
        "id": "C",
        "label": "夜衝斗六吃炸饅頭",
        "outcomes": [
          {
            "id": "C",
            "result": "外酥內軟...酥...酥per Idol 的笑容都沒你的甜",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 5,
              "stress": -10,
              "money": -250
            }
          }
        ],
        "raw": [
          "外酥內軟...酥...酥per Idol 的笑容都沒你的甜",
          0,
          -5,
          5,
          -10,
          -250,
          null
        ],
        "line": 162
      },
      {
        "id": "D",
        "label": "買一個裝上去",
        "outcomes": [
          {
            "id": "D",
            "result": "一個要40萬欸",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 15,
              "money": 0
            }
          }
        ],
        "raw": [
          "一個要40萬欸",
          0,
          -5,
          0,
          15,
          0,
          null
        ],
        "line": 163
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "午夜後交通號誌停止正常運作",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "TRA010",
    "title": "阿就沒車位啊",
    "question": "停車格被停爆沒有任何位置，你決定...",
    "choices": [
      {
        "id": "A",
        "label": "爆氣，所以路上隨便亂停。",
        "outcomes": [
          {
            "id": "A",
            "result": "啊乾車被鎖了",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 20,
              "money": -500
            }
          }
        ],
        "raw": [
          "啊乾車被鎖了",
          0,
          0,
          0,
          20,
          -500,
          null
        ],
        "line": 164
      },
      {
        "id": "B",
        "label": "算了啦，停遠一點就停遠一點，當練腿，繼續找停車格。",
        "outcomes": [
          {
            "id": "B",
            "result": "路上撿到100越南盾",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "路上撿到100越南盾",
          0,
          5,
          0,
          -5,
          0,
          null
        ],
        "line": 165
      },
      {
        "id": "C",
        "label": "我宣布明天開始騎小新來上課。",
        "outcomes": [
          {
            "id": "C",
            "result": "小新同意了嗎你就騎",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 5,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "小新同意了嗎你就騎",
          0,
          0,
          5,
          -5,
          0,
          null
        ],
        "line": 166
      },
      {
        "id": "D",
        "label": "硬塞",
        "outcomes": [
          {
            "id": "D",
            "result": "在移車的時候不小心造成整排車全倒",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": -15,
              "stress": 25,
              "money": -1500
            }
          }
        ],
        "raw": [
          "在移車的時候不小心造成整排車全倒",
          0,
          -5,
          -15,
          25,
          -1500,
          null
        ],
        "line": 167
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "電動車未停停車格而被鎖，阿就沒車位啊，是要我們怎麼樣。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "TRA011",
    "title": "漫長的返鄉路",
    "question": "你想家了，要回去嗎?",
    "choices": [
      {
        "id": "A",
        "label": "不管多麻煩都必須回去吧!",
        "outcomes": [
          {
            "id": "A",
            "result": "回家後拔麻帶你去吃那種一餐一千的好料",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 5,
              "stress": -15,
              "money": -500
            }
          }
        ],
        "raw": [
          "回家後拔麻帶你去吃那種一餐一千的好料",
          0,
          10,
          5,
          -15,
          -500,
          null
        ],
        "line": 168
      },
      {
        "id": "B",
        "label": "剛好快沒錢了，回去白嫖一下吧😘",
        "outcomes": [
          {
            "id": "B",
            "result": "你很感謝一對有錢的夫妻贊助你，value 一堆東西回嘉。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 5,
              "stress": -10,
              "money": 500
            }
          }
        ],
        "raw": [
          "你很感謝一對有錢的夫妻贊助你，value 一堆東西回嘉。",
          0,
          10,
          5,
          -10,
          500,
          null
        ],
        "line": 169
      },
      {
        "id": "C",
        "label": "想家是想家，但想到要搭公車就突然覺得還好了。",
        "outcomes": [
          {
            "id": "C",
            "result": "全對，破中正。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ],
        "raw": [
          "全對，破中正。",
          0,
          0,
          0,
          5,
          0,
          null
        ],
        "line": 170
      },
      {
        "id": "D",
        "label": "叫拔拔麻麻來嘉義載你",
        "outcomes": [
          {
            "id": "D",
            "result": "你被嗆爆，他們叫你自己滾回來。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -5,
              "stress": 10,
              "money": -300
            }
          }
        ],
        "raw": [
          "你被嗆爆，他們叫你自己滾回來。",
          0,
          0,
          -5,
          10,
          -300,
          null
        ],
        "line": 171
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "選擇前往民雄、嘉義車站或高鐵站的交通方式",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  },
  {
    "id": "TRA012",
    "title": "中正駕訓班",
    "question": "為了腳的著想，你決定去駕訓班學開車",
    "choices": [
      {
        "id": "A",
        "label": "揪朋友一起，省錢又變中正路權最大的四輪大爺。",
        "outcomes": [
          {
            "id": "A",
            "result": "中正大車神就是你",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 10,
              "stress": 5,
              "money": -2500
            }
          }
        ],
        "raw": [
          "中正大車神就是你",
          0,
          -5,
          10,
          5,
          -2500,
          null
        ],
        "line": 172
      },
      {
        "id": "B",
        "label": "搭UBER就好，反正我有的是錢😝",
        "outcomes": [
          {
            "id": "B",
            "result": "UBER至尊會員",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -5,
              "money": -800
            }
          }
        ],
        "raw": [
          "UBER至尊會員",
          0,
          5,
          0,
          -5,
          -800,
          null
        ],
        "line": 173
      },
      {
        "id": "C",
        "label": "算了算了，我開上路會撞死人，還是犧牲我的腳就好。",
        "outcomes": [
          {
            "id": "C",
            "result": "走完四年，看你要走遶境還是朝聖之路都輕鬆拿下。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 15,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "走完四年，看你要走遶境還是朝聖之路都輕鬆拿下。",
          0,
          15,
          0,
          -5,
          0,
          null
        ],
        "line": 174
      },
      {
        "id": "D",
        "label": "不用啦靠朋友就好",
        "outcomes": [
          {
            "id": "D",
            "result": "你覺得朋友開車太帥愛上他了，從此纏著他不放。",
            "probability": 100,
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 15,
              "stress": -5,
              "money": 0
            }
          }
        ],
        "raw": [
          "你覺得朋友開車太帥愛上他了，從此纏著他不放。",
          0,
          5,
          15,
          -5,
          0,
          null
        ],
        "line": 175
      }
    ],
    "issues": [],
    "category": "transport",
    "description": "一群人揪團學開車，好像可以一人便宜500，然後可以直接變中正路權最大的四輪大爺。",
    "rarity": "待定",
    "memo": null,
    "campus": "ccu"
  }
];
const unlinkedRows = [];
const endingRows = [
  {
    "ending_id": "END001",
    "text": "暴斃(猝死)",
    "stat": "體力",
    "source_range": "0-20%",
    "specific_range": [
      0,
      18
    ]
  },
  {
    "ending_id": "END002",
    "text": "因為長期不運動，被教授誤認為人體模型，搬進實驗室展示。",
    "stat": "體力",
    "source_range": "0-20%",
    "specific_range": [
      0,
      18
    ]
  },
  {
    "ending_id": "END003",
    "text": "因為太常跑保健中心，被聘為保健中心形象代言人。",
    "stat": "體力",
    "source_range": "0-20%",
    "specific_range": [
      0,
      18
    ]
  },
  {
    "ending_id": "END004",
    "text": "與宿舍床鋪融為一體，從此成為宿舍的都市傳說。",
    "stat": "體力",
    "source_range": "0-20%",
    "specific_range": [
      0,
      18
    ]
  },
  {
    "ending_id": "END005",
    "text": "被教練看中，去當奧運國手。",
    "stat": "體力",
    "source_range": "80-100%",
    "specific_range": [
      84,
      100
    ]
  },
  {
    "ending_id": "END006",
    "text": "每天從嘉義市區跑步到民雄上課，最後被中正大學奉為都市傳說。",
    "stat": "體力",
    "source_range": "80-100%",
    "specific_range": [
      84,
      100
    ]
  },
  {
    "ending_id": "END007",
    "text": "體能測驗太強，老師宣布退休。",
    "stat": "體力",
    "source_range": "80-100%",
    "specific_range": [
      84,
      100
    ]
  },
  {
    "ending_id": "END008",
    "text": "退學經營健身頻道，粉絲突破百萬。",
    "stat": "體力",
    "source_range": "80-100%",
    "specific_range": [
      84,
      100
    ]
  },
  {
    "ending_id": "END009",
    "text": "延畢",
    "stat": "學業",
    "source_range": "0-20%",
    "specific_range": [
      0,
      24
    ]
  },
  {
    "ending_id": "END010",
    "text": "退學，直接去掃條碼。",
    "stat": "學業",
    "source_range": "0-20%",
    "specific_range": [
      0,
      24
    ]
  },
  {
    "ending_id": "END011",
    "text": "讀到學弟都變教授了，你還在修大一必修。",
    "stat": "學業",
    "source_range": "0-20%",
    "specific_range": [
      0,
      24
    ]
  },
  {
    "ending_id": "END012",
    "text": "校園活化石：因為讀太久，被學校列入校史館永久展示。",
    "stat": "學業",
    "source_range": "0-20%",
    "specific_range": [
      0,
      24
    ]
  },
  {
    "ending_id": "END013",
    "text": "每科都考 59 分，教授懷疑你是不是故意的。",
    "stat": "學業",
    "source_range": "0-20%",
    "specific_range": [
      0,
      24
    ]
  },
  {
    "ending_id": "END014",
    "text": "每年都修同一堂課，教授已經會幫你保留座位。",
    "stat": "學業",
    "source_range": "0-20%",
    "specific_range": [
      0,
      24
    ]
  },
  {
    "ending_id": "END015",
    "text": "考上或推甄台大研究所(學業能力90-100)",
    "stat": "學業",
    "source_range": "80-100%",
    "specific_range": [
      90,
      100
    ]
  },
  {
    "ending_id": "END016",
    "text": "考上麻省理工(學業能力98-100)",
    "stat": "學業",
    "source_range": "80-100%",
    "specific_range": [
      98,
      100
    ]
  },
  {
    "ending_id": "END017",
    "text": "教授看你太優秀，直接把研究室交給你，自己跑去退休。",
    "stat": "學業",
    "source_range": "80-100%",
    "specific_range": [
      86,
      100
    ]
  },
  {
    "ending_id": "END018",
    "text": "還沒畢業就發表論文，結果教授要求你幫忙改他的論文。",
    "stat": "學業",
    "source_range": "80-100%",
    "specific_range": [
      86,
      100
    ]
  },
  {
    "ending_id": "END019",
    "text": "研究報告被誤送到國際研討會，意外獲得世界關注。",
    "stat": "學業",
    "source_range": "80-100%",
    "specific_range": [
      86,
      100
    ]
  },
  {
    "ending_id": "END020",
    "text": "因為沒有朋友只能待在宿舍修煉，最後成功渡劫飛升。",
    "stat": "社交",
    "source_range": "0-20%",
    "specific_range": [
      0,
      17
    ]
  },
  {
    "ending_id": "END021",
    "text": "整整四年沒有人知道你的名字，畢業紀念冊直接漏掉你。",
    "stat": "社交",
    "source_range": "0-20%",
    "specific_range": [
      0,
      17
    ]
  },
  {
    "ending_id": "END022",
    "text": "因為從來沒跟任何人互動，系統判定你是背景 NPC。",
    "stat": "社交",
    "source_range": "0-20%",
    "specific_range": [
      0,
      17
    ]
  },
  {
    "ending_id": "END023",
    "text": "社交值太低，連詐騙電話都不想打給你。",
    "stat": "社交",
    "source_range": "0-20%",
    "specific_range": [
      0,
      17
    ]
  },
  {
    "ending_id": "END024",
    "text": "走在校園裡每個人都認識你，最後決定直接出來選里長。",
    "stat": "社交",
    "source_range": "80-100%",
    "specific_range": [
      88,
      100
    ]
  },
  {
    "ending_id": "END025",
    "text": "畢業前認識全校師生，連校門口的狗都會跟你打招呼。",
    "stat": "社交",
    "source_range": "80-100%",
    "specific_range": [
      88,
      100
    ]
  },
  {
    "ending_id": "END026",
    "text": "加入太多社團，最後所有社團都推舉你當社長。",
    "stat": "社交",
    "source_range": "80-100%",
    "specific_range": [
      88,
      100
    ]
  },
  {
    "ending_id": "END027",
    "text": "因為朋友太多，畢業後每天都在主持同學婚禮，副業是主持人。",
    "stat": "社交",
    "source_range": "80-100%",
    "specific_range": [
      88,
      100
    ]
  },
  {
    "ending_id": "END028",
    "text": "每天都有聚餐，已經三年沒自己付過晚餐錢。",
    "stat": "社交",
    "source_range": "80-100%",
    "specific_range": [
      88,
      100
    ]
  },
  {
    "ending_id": "END029",
    "text": "因為完全沒有壓力，被系統判定不是地球人，返回母星研究如何統治地球。",
    "stat": "壓力",
    "source_range": "0-20%",
    "specific_range": [
      0,
      18
    ]
  },
  {
    "ending_id": "END030",
    "text": "發瘋(去鳳梨田游泳)",
    "stat": "壓力",
    "source_range": "80-100%",
    "specific_range": [
      87,
      100
    ]
  },
  {
    "ending_id": "END031",
    "text": "因為報告太多，最後進化成印表機，說話都會發出列印聲。",
    "stat": "壓力",
    "source_range": "80-100%",
    "specific_range": [
      87,
      100
    ]
  },
  {
    "ending_id": "END032",
    "text": "期末考、報告、延畢都無法動搖你，最後被寺廟邀請擔任住持。",
    "stat": "壓力",
    "source_range": "0-20%",
    "specific_range": [
      0,
      18
    ]
  },
  {
    "ending_id": "END033",
    "text": "因為情緒太穩定，逐漸變成水豚，每天泡在水裡發呆。",
    "stat": "壓力",
    "source_range": "0-20%",
    "specific_range": [
      0,
      18
    ]
  },
  {
    "ending_id": "END034",
    "text": "明明才大學生，卻已經過著退休生活，早上六點起床泡茶。",
    "stat": "壓力",
    "source_range": "0-20%",
    "specific_range": [
      0,
      18
    ]
  },
  {
    "ending_id": "END035",
    "text": "教授宣布明天期末考，你只淡淡地說：「一切都是宇宙的安排。",
    "stat": "壓力",
    "source_range": "0-20%",
    "specific_range": [
      0,
      18
    ]
  },
  {
    "ending_id": "END036",
    "text": "壓力突破人類極限，意識離開肉體，跑去宇宙觀察自己的期末報告。",
    "stat": "壓力",
    "source_range": "80-100%",
    "specific_range": [
      87,
      100
    ]
  },
  {
    "ending_id": "END037",
    "text": "看到任何穿襯衫的人，都會下意識喊：「教授，我作業明天交！」",
    "stat": "壓力",
    "source_range": "80-100%",
    "specific_range": [
      87,
      100
    ]
  },
  {
    "ending_id": "END038",
    "text": "去民雄火車站乞討",
    "stat": "金錢",
    "source_range": "生活費歸零"
  },
  {
    "ending_id": "END039",
    "text": "靠著各大賣場的試吃活動生存，最後成為美食評論家。",
    "stat": "金錢",
    "source_range": "生活費歸零"
  },
  {
    "ending_id": "END040",
    "text": "因為生活費不夠，被異世界召喚，結果連勇者裝備都要分期付款。",
    "stat": "金錢",
    "source_range": "生活費歸零"
  },
  {
    "ending_id": "END041",
    "text": "打開錢包發現裡面不是沒錢，而是一個可以通往異世界的黑洞。",
    "stat": "金錢",
    "source_range": "生活費歸零"
  },
  {
    "ending_id": "END042",
    "text": "每天蒐集寶特瓶換錢，最後成立環保企業。",
    "stat": "金錢",
    "source_range": "生活費歸零"
  },
  {
    "ending_id": "END043",
    "text": "恭喜你大學順利畢業了(≧∇≦)！去體驗更多的人生吧！",
    "category": "普通結局"
  },
  {
    "ending_id": "END044",
    "text": "被包養( 在交友軟體遇到67歲男，要繼續認識嗎)",
    "category": "驚喜結局"
  },
  {
    "ending_id": "END045",
    "text": "通識第二向度作業要去後山挖土，結果挖到金礦，一夜暴富。",
    "category": "驚喜結局"
  }
];
const generatedEvents = eventCatalog.filter(event => !event.issues.length);
