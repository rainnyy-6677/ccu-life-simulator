"""Build all game pools from an explicitly provided 01/02/07 Sheets export."""
import argparse
import json
import re
import unicodedata
from decimal import Decimal
from pathlib import Path

from import_events import ROOT, CATEGORIES, STATS, outcomes


def require(ok, message):
    if not ok:
        raise ValueError(message)


def render(name, value):
    return f"const {name} = " + json.dumps(value, ensure_ascii=False, indent=2, allow_nan=False) + ";\n"


def graduation_range(eid, kind, condition):
    prefix = {"體力":"體力歸零提前結局，或", "社交":"社交歸零提前結局，或",
              "壓力":"壓力達100提前結局，或"}.get(kind, "")
    match = re.fullmatch(
        rf"畢業時{kind}(\d+)～(\d+)(?:，額外(\d+(?:\.\d+)?)%抽選通過後加入候選池)?",
        condition.removeprefix(prefix))
    require(match, f"{eid} 畢業條件格式錯誤：{condition}")
    lo, hi = map(int, match.groups()[:2])
    require(0 <= lo <= hi <= 100, f"{eid} 範圍錯誤")
    chance = match[3]
    if eid == "END016":
        runtime = (ROOT / "endings.js").read_text(encoding="utf-8")
        setting = re.search(r"^const mitChance = ([0-9.]+);", runtime, re.M)
        require(chance and setting and 0 < Decimal(chance) <= 100 and
                Decimal(chance) == Decimal(setting[1]) * 100,
                "END016 額外抽選機率與遊戲不一致")
    else:
        require(not chance, f"{eid} 不支援額外抽選")
    return [lo, hi]


def sync(source, build=False):
    doc = json.loads(Path(source).read_text(encoding="utf-8"))
    master, options, endings = (doc[k] for k in ("master", "options", "endings"))
    require(master[0][:6] == ["事件 ID","事件名稱","類別","劇情描述","稀有度","備註"], "01 欄位")
    require(options[0][:4]+[options[0][4].strip()]+options[0][5:12] == "事件 ID|問題|選項 ID|選項文字|結果描述|學業變化|健康體力變化|社交變化|壓力變化|金錢變化（NT$）|連結|備註".split("|"), "02 欄位")
    require(endings[0][:7] == "結局 ID|結局類型|數值方向|結局原文|觸發條件|狀態|圖片路徑".split("|"), "07 欄位")
    events, report, skipped = {}, [], []
    for line, row in enumerate(master[1:], 2):
        key, title, category, desc, rarity, memo = (row+[None]*6)[:6]
        eid = key.strip()
        require(re.fullmatch("[A-Z]{3}[0-9]{3}", eid) and eid not in events, f"01:{line} ID {key}")
        if eid != key:
            report.append(f"01:{line} {eid} 去除 ID 空格")
        e = events[eid] = dict(id=eid, title=title, question=None, choices=[], issues=[])
        if not eid.startswith(("BAS","ABS")):
            e.update(category=CATEGORIES.get(category), description=desc, rarity=rarity, memo=memo, campus="ccu")
            if not desc:
                e["issues"].append("缺劇情描述")
            if not title or category not in CATEGORIES:
                e["issues"].append("標題或類別不完整")
    direct = {}
    previous = None
    for line, original in enumerate(options[1:], 2):
        key, question, raw_id, label, result, *rest = (original+[None]*13)[:13]
        cid = unicodedata.normalize("NFKC", raw_id or "").strip()
        eid = (key or previous or "").strip()
        require(eid in events and re.fullmatch("[A-Z]",cid), f"02:{line} {eid} {cid}")
        previous = eid
        if not key:
            require(not question and events[eid]["choices"] and ord(cid)==ord(events[eid]["choices"][-1]["id"])+1, f"02:{line} 缺 ID")
        if cid != raw_id:
            report.append(f"02:{line} {eid} 全形轉半形 {cid}")
        e=events[eid]
        if question:
            if e["question"] and e["question"]!=question:
                e["issues"].append(f"第 {line} 列問題不一致")
            else:
                e["question"]=question
        if any(c["id"]==cid for c in e["choices"]):
            e["issues"].append(f"第 {line} 列重複 {cid}")
        require(label is not None and str(label).strip(), f"02:{line} 選項空白")
        values=rest[:5]
        if isinstance(result,(int,float)):
            result=str(result)
        note=rest[6]
        if result is None and eid.startswith(("BAS","ABS")):
            require(all(type(v) in (int,float) for v in values), f"02:{line} 數值")
            branches=[dict(id=cid,effects=dict(zip(STATS,values)))]
        else:
            branches=outcomes([eid,question,cid,label,result,*values,note])
            if not branches:
                e["issues"].append(f"{cid} 缺結果")
        for branch in branches:
            require(0 < branch.get("probability",100) <= 100, f"02:{line} 機率")
            for stat in STATS:
                val=branch["effects"].get(stat)
                if val is None:
                    report.append(f"02:{line} {eid}-{branch['id']} 未填 {stat}，不套用")
                elif stat!="money" and abs(val)>30:
                    report.append(f"02:{line} {eid}-{branch['id']} {stat} {val:+} 超出範圍，保留")
            if not branch["effects"] and not branch.get("directEnding"):
                e["issues"].append(f"{cid} 缺數值")
            if "directEnding" in branch:
                d=branch["directEnding"]
                require(d["ending_id"] not in direct, "重複事件結局")
                direct[d["ending_id"]]=d["text"]
        c=dict(id=cid,label=str(label),outcomes=branches)
        if not eid.startswith(("BAS","ABS")):
            c.update(raw=[result,*values,note],line=line)
        e["choices"].append(c)
    for eid,e in events.items():
        if not e["question"] or len(e["choices"])<2:
            e["issues"].append("缺問題或選項不足")
        if e["issues"]:
            report.append(eid+" 暫停："+"、".join(e["issues"]))
        if eid.startswith(("BAS","ABS")):
            require(not e["issues"] and [c["id"] for c in e["choices"]]==list("ABCD"), eid)
            del e["issues"]
        if eid.startswith("BAS"):
            for c in e["choices"]:
                require((ROOT/"assets/reactions"/f"{eid}_{c['id']}.png").is_file(), eid+" 缺圖")
    rows,seen=[],set()
    for rec in endings[1:]:
        i,kind,direction,story,condition,status,image=rec[:7]
        require(i not in seen and story and image==f"assets/endings/{i}.svg", "07:"+i)
        seen.add(i)
        if kind=="事件專屬":
            require(direct.get(i)==story, "02、07 結局不一致 "+i)
            continue
        row=dict(ending_id=i,text=story)
        if kind in ("驚喜結局","普通結局"):
            row["category"]=kind
        else:
            require(kind in ("學業","體力","社交","壓力","金錢"),i)
            row.update(stat=kind,source_range="生活費歸零" if kind=="金錢" else {"低值":"0-20%","高值":"80-100%"}[direction])
            if kind != "金錢":
                limits = graduation_range(i, kind, condition)
                require(doc.get("local_ranges", {}).get(i, limits) == limits, f"{i} 範圍不一致")
                row["specific_range"] = limits
        rows.append(row)
    require(len(rows)==45 and len(direct)==6 and len(seen|direct.keys())==51,"結局筆數不符")
    for i in sorted(seen|direct.keys()):
        require((ROOT/"assets/endings"/(i+".svg")).is_file(),i+" 缺圖")
        if i not in seen:
            report.append(i+" 來自02備註，07尚未列入")
    regular=[e for k,e in events.items() if not k.startswith(("BAS","ABS"))]
    files={"events.generated.js":render("eventCatalog",regular)+render("unlinkedRows",skipped)+render("endingRows",rows)+
           "const generatedEvents = eventCatalog.filter(event => !event.issues.length);\n"}
    for prefix,name in [("BAS","basic"),("ABS","abs")]:
        pool=[v for k,v in events.items() if k.startswith(prefix)]
        files[name+"-events.generated.js"]=render("generated"+name.title()+"Events",pool)
    for name,pool in [("全部",list(events.values())),("一般",regular),("啟用",[e for e in events.values() if not e.get("issues")])]:
        choices=[c for e in pool for c in e["choices"]]
        print(name,len(pool),len(choices),sum(len(c["outcomes"]) for c in choices))
    print("\n".join(report))
    if build:
        for filename,content in files.items():
            tmp=ROOT/(filename+".tmp")
            tmp.write_bytes(content.encode())
            tmp.replace(ROOT/filename)
        (ROOT/"data/sheets-validation.txt").write_text("\n".join(report),encoding="utf-8")


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("source",type=Path)
    parser.add_argument("--build",action="store_true")
    args=parser.parse_args()
    sync(args.source,args.build)
