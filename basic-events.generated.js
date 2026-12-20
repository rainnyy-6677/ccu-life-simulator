const generatedBasicEvents = [
  {
    "id": "BAS001",
    "title": "學分調查",
    "question": "這學期想修幾學分",
    "choices": [
      {
        "id": "A",
        "label": "16",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 3,
              "energy": 8,
              "social": 5,
              "stress": -8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "21",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 10,
              "energy": 0,
              "social": 0,
              "stress": 3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "25",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 15,
              "energy": -8,
              "social": -4,
              "stress": 10,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "31",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 20,
              "energy": -18,
              "social": -10,
              "stress": 20,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS002",
    "title": "要不要轉系調查",
    "question": "之後會想轉系嗎",
    "choices": [
      {
        "id": "A",
        "label": "一定要",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 8,
              "energy": -5,
              "social": -3,
              "stress": 10,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "不確定蠻想的",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 3,
              "energy": -2,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "還好",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "完全不會",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 5,
              "energy": 2,
              "social": 3,
              "stress": -5,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS003",
    "title": "要不要重考調查",
    "question": "會想要重考嗎",
    "choices": [
      {
        "id": "A",
        "label": "感覺中正很適合讀書欸，可以考慮。",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 8,
              "energy": -5,
              "social": -5,
              "stress": 8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "中正很棒啊，幹嘛重考。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 3,
              "energy": 3,
              "social": 5,
              "stress": -8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "我一定是重考的啦",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 15,
              "energy": -12,
              "social": -10,
              "stress": 15,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "考了也還是在中正",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS004",
    "title": "要不要雙主修或輔系",
    "question": "之後會想雙主修或輔系嗎?",
    "choices": [
      {
        "id": "A",
        "label": "我要轉系",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 8,
              "energy": -5,
              "social": -3,
              "stress": 8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "我覺得太累了，學程就好。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 6,
              "energy": -3,
              "social": 0,
              "stress": 3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "不可能，從來沒想過。",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 3,
              "stress": -5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "我都要",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 18,
              "energy": -15,
              "social": -8,
              "stress": 18,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS005",
    "title": "想拿書卷獎嗎",
    "question": "有沒有想拚書卷獎?",
    "choices": [
      {
        "id": "A",
        "label": "怎麼可能? 我一定是輸卷獎。",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": -8,
              "energy": 5,
              "social": 3,
              "stress": -5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "兩萬塊欸，不拿白不拿。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 18,
              "energy": -10,
              "social": -5,
              "stress": 15,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "我的目標是歐趴",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "感覺認真讀書有機會",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 12,
              "energy": -5,
              "social": -3,
              "stress": 8,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS006",
    "title": "想加社團嗎",
    "question": "想加社團嗎",
    "choices": [
      {
        "id": "A",
        "label": "加",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": -3,
              "energy": -5,
              "social": 15,
              "stress": -5,
              "money": -500
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "我加球隊不加社團",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": -3,
              "energy": 8,
              "social": 12,
              "stress": -8,
              "money": -500
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "我要卷GPA沒時間",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 15,
              "energy": -5,
              "social": -10,
              "stress": 10,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "我想加，但不知道要加哪一個。",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 3,
              "stress": 2,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS007",
    "title": "想加學生會嗎",
    "question": "想加學生會嗎",
    "choices": [
      {
        "id": "A",
        "label": "感覺好像要加一下",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": -3,
              "energy": -5,
              "social": 12,
              "stress": 3,
              "money": -300
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "那在幹嘛",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "我沒興去",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 3,
              "energy": 3,
              "social": -3,
              "stress": -3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "我要選學生會長",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": -5,
              "energy": -10,
              "social": 20,
              "stress": 12,
              "money": -300
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS008",
    "title": "有要打工嗎",
    "question": "有想要打工嗎",
    "choices": [
      {
        "id": "A",
        "label": "超想，想去校內打工。",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": -3,
              "energy": -5,
              "social": 5,
              "stress": 3,
              "money": 800
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "超想，想去校外的。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": -5,
              "energy": -10,
              "social": 8,
              "stress": 5,
              "money": 1200
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "超想，想接家教。",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 5,
              "energy": -8,
              "social": 5,
              "stress": 5,
              "money": 1500
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "沒有想過",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 3,
              "energy": 5,
              "social": 0,
              "stress": -3,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS009",
    "title": "要不要加系學會",
    "question": "要不要加系學會?",
    "choices": [
      {
        "id": "A",
        "label": "不加，沒錢。",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -3,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "不加，沒時間。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 5,
              "energy": 5,
              "social": -3,
              "stress": -3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "我一定加",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": -3,
              "energy": -5,
              "social": 12,
              "stress": 3,
              "money": -500
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "我要選系學會長",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": -5,
              "energy": -10,
              "social": 20,
              "stress": 12,
              "money": -500
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS010",
    "title": "哪裡人",
    "question": "你是哪裡人?",
    "choices": [
      {
        "id": "A",
        "label": "東部人",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "北部人",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "中部人",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "南部人",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS011",
    "title": "晚餐想要吃什麼?",
    "question": "晚餐想要吃什麼?",
    "choices": [
      {
        "id": "A",
        "label": "都可以",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "隨便",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "我全都吃膩了",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 4,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "我以為這句話是我要問的",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 3,
              "stress": 0,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS012",
    "title": "早餐要吃什麼",
    "question": "早餐要吃什麼",
    "choices": [
      {
        "id": "A",
        "label": "沒人起得來",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": -3,
              "energy": -8,
              "social": 0,
              "stress": 3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "我吃完會大暈碳欸，不敢吃。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": -2,
              "energy": -5,
              "social": 0,
              "stress": 2,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "當然要吃炒泡麵+蛋餅+大冰奶",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 0,
              "stress": -5,
              "money": -120
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "一顆茶葉蛋",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 3,
              "social": 0,
              "stress": 0,
              "money": -15
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS013",
    "title": "午餐要吃什麼",
    "question": "午餐要吃什麼",
    "choices": [
      {
        "id": "A",
        "label": "我吃過早餐了，不吃午餐。",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": -2,
              "energy": -6,
              "social": 0,
              "stress": 2,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "連堂的人沒資格吃午餐啦",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": -3,
              "energy": -10,
              "social": 0,
              "stress": 6,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "一定是全家",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 8,
              "social": 0,
              "stress": -3,
              "money": -100
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "一定是共教便當",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": -4,
              "money": -90
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS014",
    "title": "你今天想吃哪一家健康餐?",
    "question": "健康餐殘酷四選一?",
    "choices": [
      {
        "id": "A",
        "label": "食凡",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 0,
              "stress": -5,
              "money": -150
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "chill bowl",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 0,
              "stress": -5,
              "money": -150
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "蔬芙",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 0,
              "stress": -5,
              "money": -150
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "simple fit",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 0,
              "stress": -5,
              "money": -150
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS015",
    "title": "今天下午沒課，你想去哪裡?",
    "question": "今天下午沒課，你有什麼規劃?",
    "choices": [
      {
        "id": "A",
        "label": "一定是回家睡覺",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 18,
              "social": -3,
              "stress": -12,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "一定是去健身房",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 3,
              "stress": -10,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "圖書館是我家",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 15,
              "energy": -5,
              "social": -2,
              "stress": 5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "肯定是路易莎",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 8,
              "energy": 2,
              "social": 3,
              "stress": -5,
              "money": -100
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS016",
    "title": "今天是禮拜五，回家嗎?",
    "question": "今天是禮拜五，回家嗎?",
    "choices": [
      {
        "id": "A",
        "label": "北部人沒資格回家",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 2,
              "social": -3,
              "stress": 5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "我嘉義人欸每天都回",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 8,
              "social": 5,
              "stress": -10,
              "money": -50
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "誰六日待中正啊超無聊",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 8,
              "social": 5,
              "stress": -8,
              "money": -300
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "不回，我要出國玩。",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -5,
              "money": -2500
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS017",
    "title": "你今天連六，中午還吃飯嗎?",
    "question": "你今天連六，中午還吃飯嗎?",
    "choices": [
      {
        "id": "A",
        "label": "我上課嚴肅開吃",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": -3,
              "money": -90
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "根本沒時間買",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": -3,
              "energy": -12,
              "social": 0,
              "stress": 8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "我要省錢不吃",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": -2,
              "energy": -10,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "我中午都不會餓",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": -4,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS018",
    "title": "只能選一間飲料，你選誰?",
    "question": "只能選一間麵店，你選誰?",
    "choices": [
      {
        "id": "A",
        "label": "豐正",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": -5,
              "money": -100
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "紅樓",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": -5,
              "money": -100
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "牛津伯爵",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": -5,
              "money": -100
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "一番",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": -5,
              "money": -100
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS019",
    "title": "你今天想吃哪一家義大利麵?",
    "question": "你今天想吃哪一家義大利麵?",
    "choices": [
      {
        "id": "A",
        "label": "不用問我只吃三米蘭",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 0,
              "stress": -6,
              "money": -180
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "一定是薩克",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 0,
              "stress": -6,
              "money": -180
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "一定是即時樂",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 0,
              "stress": -6,
              "money": -180
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "一定是米六裡",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 0,
              "stress": -6,
              "money": -180
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS020",
    "title": "你今天想吃哪一家火鍋?",
    "question": "你今天想吃哪一家火鍋?",
    "choices": [
      {
        "id": "A",
        "label": "我只吃過八鍋",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 15,
              "social": 3,
              "stress": -8,
              "money": -200
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "八豆夭",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 15,
              "social": 3,
              "stress": -8,
              "money": -200
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "誠實",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 15,
              "social": 3,
              "stress": -8,
              "money": -200
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "21金",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 15,
              "social": 3,
              "stress": -8,
              "money": -200
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS021",
    "title": "今天宵夜局約哪?",
    "question": "今天宵夜局約哪?",
    "choices": [
      {
        "id": "A",
        "label": "七里香",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 3,
              "social": 10,
              "stress": -6,
              "money": -60
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "果真",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 3,
              "social": 10,
              "stress": -6,
              "money": -60
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "海派",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 10,
              "stress": -6,
              "money": -100
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "楊家豆漿",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 8,
              "social": 10,
              "stress": -6,
              "money": -90
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS022",
    "title": "宵夜殘酷四選一?",
    "question": "宵夜殘酷四選一?",
    "choices": [
      {
        "id": "A",
        "label": "燒仙草加一堆料",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -6,
              "money": -65
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "鹹酥雞",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -8,
              "money": -120
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "滷味",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 8,
              "social": 0,
              "stress": -6,
              "money": -100
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "章魚燒",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -5,
              "money": -60
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS023",
    "title": "你覺得上大學什麼最重要?",
    "question": "你覺得上大學什麼最重要?",
    "choices": [
      {
        "id": "A",
        "label": "一定是GPA",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 15,
              "energy": -8,
              "social": -5,
              "stress": 10,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "一定是學到知識，我不在意GPA。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 15,
              "energy": -5,
              "social": 0,
              "stress": 3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "一定是交朋友",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": -3,
              "energy": -3,
              "social": 18,
              "stress": -5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "睡飽",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": -3,
              "energy": 18,
              "social": -3,
              "stress": -12,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS024",
    "title": "你比較喜歡上哪一種課?",
    "question": "你比較喜歡上哪一種課?",
    "choices": [
      {
        "id": "A",
        "label": "超硬超級有料，但不甜。",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 18,
              "energy": -10,
              "social": 0,
              "stress": 12,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "超涼超無聊，但不甜。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "超硬超級有料，而且很甜。",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 20,
              "energy": -10,
              "social": 0,
              "stress": 8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "超級麻煩，但超甜。",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 10,
              "energy": -8,
              "social": 0,
              "stress": 8,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS025",
    "title": "轉系雙主修你選誰?",
    "question": "轉系雙主修你選誰?",
    "choices": [
      {
        "id": "A",
        "label": "一定是轉系",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 8,
              "energy": -5,
              "social": -3,
              "stress": 8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "一定是雙主",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 15,
              "energy": -10,
              "social": -5,
              "stress": 12,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "我兩個都要",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 20,
              "energy": -18,
              "social": -8,
              "stress": 20,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "轉學",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 5,
              "energy": -5,
              "social": -5,
              "stress": 10,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS026",
    "title": "AI殘酷四選一",
    "question": "AI殘酷四選一",
    "choices": [
      {
        "id": "A",
        "label": "chatgpt",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 0,
              "stress": -3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "claude",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 0,
              "stress": -3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "gemini",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 0,
              "stress": -3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "copilot",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 0,
              "stress": -3,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS027",
    "title": "圖書館哪一層最讚?",
    "question": "圖書館哪一層最讚?",
    "choices": [
      {
        "id": "A",
        "label": "肯定是有沙發的地方",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 2,
              "energy": 8,
              "social": 0,
              "stress": -8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "肯定是有討論室的地方",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 8,
              "energy": -2,
              "social": 10,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "肯定是一樓",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 3,
              "stress": -2,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "肯定是八樓",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 8,
              "energy": 2,
              "social": 0,
              "stress": -4,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS028",
    "title": "你喜歡中正嗎?",
    "question": "你喜歡中正嗎?",
    "choices": [
      {
        "id": "A",
        "label": "我超愛",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 3,
              "social": 5,
              "stress": -10,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "我覺得不錯啊!",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 2,
              "social": 3,
              "stress": -5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "還好",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "爛中正",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -3,
              "stress": 10,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS029",
    "title": "你最喜歡中正的哪一個優點?",
    "question": "你最喜歡中正的哪一個優點?",
    "choices": [
      {
        "id": "A",
        "label": "房租便宜",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "自由選修選擇很多",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 8,
              "energy": 0,
              "social": 0,
              "stress": -3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "很多不同種類的運動可以體驗",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 8,
              "social": 5,
              "stress": -5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "很chill，很適合度假。",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 0,
              "stress": -10,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS030",
    "title": "你有一個可以重新選擇學校的機會，你還會選中正嗎?",
    "question": "你有一個可以重新選擇學校的機會，你還會選中正嗎?",
    "choices": [
      {
        "id": "A",
        "label": "當然，我完全不後悔。",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 3,
              "social": 5,
              "stress": -10,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "還可以吧，反正成績到哪我就上哪。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": -2,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "我...我...不知道",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 4,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "我超後悔",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -3,
              "stress": 12,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS031",
    "title": "以下四個物品你都沒有，你只能選擇買一個留在中正，你會選哪一個?",
    "question": "以下四個物品你都沒有，你只能選擇買一個留在中正，你會選哪一個?",
    "choices": [
      {
        "id": "A",
        "label": "電動車",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 8,
              "social": 3,
              "stress": -5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "機車",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 3,
              "stress": -5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "汽車",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 12,
              "social": 5,
              "stress": -8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "必修全部考古題",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 8,
              "energy": 0,
              "social": 0,
              "stress": -3,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS032",
    "title": "你最喜歡去哪裡運動?",
    "question": "你最喜歡去哪裡運動?",
    "choices": [
      {
        "id": "A",
        "label": "體育館",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 3,
              "stress": -8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "操場",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 0,
              "stress": -8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "籃球、排球或網球場",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 0,
              "energy": 10,
              "social": 10,
              "stress": -8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "高爾夫球或撞球場",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 5,
              "social": 8,
              "stress": -6,
              "money": -30
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS033",
    "title": "你上大學最後悔沒提早做準備的事?",
    "question": "你上大學最後悔沒提早做準備的事?",
    "choices": [
      {
        "id": "A",
        "label": "沒有抵免通識英文",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": -5,
              "energy": 0,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "沒考機車駕照",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": -3,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "沒有抵免通識英文",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": -5,
              "energy": 0,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "我都有",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 5,
              "energy": 3,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS034",
    "title": "你覺得中正最雷的地方?",
    "question": "你覺得中正最雷的地方?",
    "choices": [
      {
        "id": "A",
        "label": "下雨天騎電動車全濕",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 0,
              "energy": -5,
              "social": 0,
              "stress": 8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "只能棄選一堂課",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": -3,
              "energy": 0,
              "social": 0,
              "stress": 8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "網路很差",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": -3,
              "energy": 0,
              "social": 0,
              "stress": 8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "吃東西的選擇很少",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": 0,
              "stress": 8,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS035",
    "title": "教授說這堂課不點名，你還會去嗎？",
    "question": "教授說這堂課不點名，你還會去嗎？",
    "choices": [
      {
        "id": "A",
        "label": "我一定去，我沒翹過課。",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 12,
              "energy": -5,
              "social": 0,
              "stress": 3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "基本上都會現啦，就偶爾會懶一下。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 5,
              "energy": 2,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "這種課就是專門為我設計的，我一定翹。",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": -12,
              "energy": 8,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "蛤，有差嗎，有點名我也不會出現。",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": -18,
              "energy": 8,
              "social": -3,
              "stress": -3,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS036",
    "title": "你通常都坐教室的哪個位置？",
    "question": "你通常都坐教室的哪個位置？",
    "choices": [
      {
        "id": "A",
        "label": "前面",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 8,
              "energy": -2,
              "social": 0,
              "stress": 2,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "後面",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 2,
              "social": 0,
              "stress": -2,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "中間",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "我沒得選，我都座別人挑剩的，因為我每次都遲到。",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": -5,
              "energy": -2,
              "social": 0,
              "stress": 5,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS037",
    "title": "你上課最常在做什麼？",
    "question": "你上課最常在做什麼？",
    "choices": [
      {
        "id": "A",
        "label": "當然是上課阿，不然勒。",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 12,
              "energy": -4,
              "social": 0,
              "stress": 3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "就是基本上會聽，偶爾恍神一下或是在發呆。",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 5,
              "energy": 0,
              "social": 0,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "脆和哀居輪流滑",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": -8,
              "energy": 0,
              "social": 0,
              "stress": -3,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "睡覺",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": -10,
              "energy": 10,
              "social": 0,
              "stress": -5,
              "money": 0
            }
          }
        ]
      }
    ]
  },
  {
    "id": "BAS038",
    "title": "你是哪一種分組報告的組員？",
    "question": "你是哪一種分組報告的組員？",
    "choices": [
      {
        "id": "A",
        "label": "主揪型",
        "outcomes": [
          {
            "id": "A",
            "effects": {
              "academics": 8,
              "energy": -5,
              "social": 15,
              "stress": 8,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "B",
        "label": "被動型",
        "outcomes": [
          {
            "id": "B",
            "effects": {
              "academics": 0,
              "energy": 0,
              "social": -3,
              "stress": 0,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "C",
        "label": "實力派",
        "outcomes": [
          {
            "id": "C",
            "effects": {
              "academics": 15,
              "energy": -8,
              "social": 8,
              "stress": 5,
              "money": 0
            }
          }
        ]
      },
      {
        "id": "D",
        "label": "啊，我喔，我超雷的啦，哈哈。",
        "outcomes": [
          {
            "id": "D",
            "effects": {
              "academics": -8,
              "energy": 5,
              "social": -15,
              "stress": 3,
              "money": 0
            }
          }
        ]
      }
    ]
  }
];
