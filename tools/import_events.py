"""第一階段：保留兩張主表的原文，區分候選資料與正式事件。"""
import argparse
import json
import re
from collections import Counter
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
STATS = ("academics", "energy", "social", "stress", "money")
DIRECT_CHOICES = {("SPE001", "C"), ("CAM003", "A"), ("CAM010", "B"),
                  ("DOR003", "C"), ("SOC006", "B")}
CATEGORIES = dict(zip("課業 交通 住宿 飲食 社交 校園 特殊".split(),
                      "study transport housing food social campus special".split()))
BLOCK = re.compile(r"結果 ID：([A-Z]\d+)\n結果描述：(.*?)\n機率：(\d+(?:\.\d+)?)%", re.S)
NUMBER = r"[+-]?\d+(?:\.\d+)?"


def effect(cell, ids):
    if cell is None or cell == "":
        return {}
    if type(cell) in (float, int):
        return dict.fromkeys(ids, cell)
    # Excel 將 +5 等常數儲存為 =5。拒絕其他公式。
    if re.fullmatch("=" + NUMBER, str(cell)):
        return dict.fromkeys(ids, float(cell[1:]))
    values = {}
    for line in str(cell).strip().splitlines():
        match = re.fullmatch(r"([A-Z]\d+)(?:\s*[:：]\s*|(?=[+-]))(" + NUMBER + ")", line)
        if not match or match[1] not in ids or match[1] in values:
            raise ValueError(f"數值或分支不明 {cell!r}")
        values[match[1]] = float(match[2])
    return values


def outcomes(row):
    key, _, cid, _, text, *rest = row
    direct = (key, cid) in DIRECT_CHOICES
    if direct and not (isinstance(rest[5], str) and rest[5].strip()):
        raise ValueError("缺直達結局備註")
    if not text and not direct:
        return []
    parts = list(BLOCK.finditer(text or ""))
    if "結果 ID" in (text or ""):
        if len(parts) < 2 or BLOCK.sub("", text[parts[0].start():]).strip():
            raise ValueError("結果格式不完整")
        ids = [m[1] for m in parts]
        if not cid or len(set(ids)) != len(ids) or not all(i.startswith(cid) for i in ids):
            raise ValueError("結果 ID 重複或不符")
        prefix = text[:parts[0].start()]
        results = [dict(id=m[1], result=prefix + m[2], probability=float(m[3])) for m in parts]
        if sum(r["probability"] for r in results) != 100:
            raise ValueError("機率合計不等於 100%")
    else:
        ids = [cid]
        results = [dict(id=cid, result=text, probability=100)]
    columns = {name: effect(cell, ids) for name, cell in zip(STATS, rest[:5])}
    for result in results:
        rid = result["id"]
        result["effects"] = {k: v[rid] for k, v in columns.items() if rid in v}
        if direct:
            result["directEnding"] = dict(ending_id=f"{key}-{cid}", text=rest[5])
        elif (key, cid, rid) == ("FOD001", "B", "B1"):
            if not rest[5] or not rest[5].startswith("B1:"):
                raise ValueError("缺 B1 結局")
            result["directEnding"] = dict(ending_id="FOD001-B1", text=rest[5][3:])
    return results


def read(root):
    data = root / "data"
    book = openpyxl.load_workbook(data / "中正人生模擬器－事件資料庫.xlsx", read_only=True)
    try:
        master = list(book["01 事件總表"].values)
        options = list(book["02 選項與結果"].values)
    finally:
        book.close()
    header = options.pop(0)
    if master.pop(0)[:6] != tuple("事件 ID|事件名稱|類別|劇情描述|稀有度|備註".split("|")) or (
        header[:10] != tuple("事件 ID|問題|選項 ID|選項文字|結果描述|學業變化|健康體力變化|社交變化|壓力變化|金錢變化（NT$）".split("|"))
        or "備註" not in header
    ):
        raise ValueError("請核對主表欄位")
    rows = json.loads((data / "endings_v3.json").read_text(encoding="utf-8-sig"))["ending_rows"]
    if len(rows) != 45 or len({r["ending_id"] for r in rows}) != 45 or not all(r["text"] for r in rows):
        raise ValueError("結局資料不完整")
    titles = Counter(r[1] for r in master if r[0])
    events = {}
    notes = []
    for line, row in enumerate(master, 2):
        key, title, category, description, rarity, memo = (row + (None,) * 6)[:6]
        if not key:
            if any(row[:4]):
                notes.append(f"01 第 {line} 列缺 ID")
            continue
        if key in events:
            raise ValueError(f"事件 ID 重複 {key}")
        events[key] = dict(id=key, title=title, category=CATEGORIES.get(category), description=description,
                           rarity=rarity, memo=memo, campus="ccu", question=None, choices=[], issues=[])
        if titles[title] > 1 or category not in CATEGORIES or not title or not description:
            events[key]["issues"].append("標題重複或基本資料不完整")
    orphan = []
    previous_key = None
    # 舊工作簿的備註在 K，線上新版在 L。只補舊版缺少的兩個結局。
    numbered = [(i, tuple(r[:10]) + (r[header.index("備註")],)) for i, r in enumerate(options, 2)]
    snapshot = json.loads(Path(__file__).with_name("direct-ending-rows.json").read_text(encoding="utf-8"))
    def synced(line):
        r = snapshot[str(line)]
        return line, tuple(r[:10]) + (r[11] if len(r) > 11 else None,)
    if not any(r[0] == "SOC006" and any(r[3:10]) for _, r in numbered):
        numbered = [(i, r) for i, r in numbered if r[0] != "SOC006"]
        numbered.extend(synced(i) for i in range(191, 195))
    for line, row in numbered:
        if row[0] == "SOC006" and row[2]:
            row = (*row[:2], row[2].translate(str.maketrans("ＡＢＣＤ", "ABCD")), *row[3:])
        if row[0] == "DOR003" and row[2] == "C" and not row[10] and row[4] == "有個神秘人花重金買下了你的特製香水，你賺到了":
            line, row = synced(73)
        key, question, cid, label, text = row[:5]
        if key not in events:
            if any(row[:10]):
                orphan.append(dict(line=line, row=row))
                notes.append(f"02 第 {line} 列無法對應事件")
                if not key and cid and not question and previous_key in events:
                    events[previous_key]["issues"].append(f"相鄰第 {line} 列選項歸屬待確認")
            continue
        previous_key = key
        event = events[key]
        if question:
            if event["question"] and event["question"] != question:
                event["issues"].append("問題不一致")
            event["question"] = question
        if not label and not text:
            if cid:
                event["issues"].append(f"第 {line} 列缺選項文字")
            continue
        if not cid or not label or any(c["id"] == cid for c in event["choices"]):
            event["issues"].append(f"第 {line} 列選項缺漏或重複")
        try:
            branches = outcomes(row)
        except ValueError as exc:
            event["issues"].append(f"第 {line} 列 {exc}")
            branches = []
        event["choices"].append(dict(id=cid, label=label, outcomes=branches, raw=row[4:], line=line))
    for e in events.values():
        if not e["question"] or len(e["choices"]) < 2:
            e["issues"].append("缺問題或不足兩個選項")
        for c in e["choices"]:
            if not c["outcomes"]:
                e["issues"].append(f'{c["id"]} 缺結果')
            for r in c["outcomes"]:
                # 試玩只套用明列的變化。沒有任何數值且非直達的結果暫緩。
                if not r["effects"] and not r.get("directEnding"):
                    e["issues"].append(r["id"] + " 五項數值全空")
                if not r["result"] and not r.get("directEnding"):
                    e["issues"].append(r["id"] + " 缺結果文字")
        if e["issues"]:
            notes.append(e["id"] + " " + "；".join(e["issues"]))
    return list(events.values()), rows, orphan, notes


def build(root, mode):
    events, endings, orphan, notes = read(root)
    playable = [e for e in events if not e["issues"]]
    ids = [e["id"] for e in playable]
    choices = [c for e in events for c in e["choices"]]
    results = [r for c in choices for r in c["outcomes"]]
    summary = (f"事件 {len(events)}，問題 {sum(bool(e['question']) for e in events)}，"
               f"有文字選項 {len(choices)}，有結果選項 {sum(bool(c['outcomes']) for c in choices)}，"
               f"多結果選項 {sum(len(c['outcomes']) > 1 for c in choices)}，結果 {len(results)}，"
               f"直達結局 {sum('directEnding' in r for r in results)}，"
               f"未關聯列 {len(orphan)}，結局 {len(endings)}，可試玩 {len(ids)}")
    active_endings = [r["directEnding"]["ending_id"] for e in playable
                      for c in e["choices"] for r in c["outcomes"] if "directEnding" in r]
    report = "\n".join([summary, "試玩事件 " + "、".join(ids),
                        "可觸發直達結局 " + "、".join(active_endings), "暫緩原因", *notes]) + "\n"
    print(report if mode == "check" else summary)
    if mode != "check":
        (root / "data/events-import-report.txt").write_text(report, encoding="utf-8")
    if mode == "build":
        content = {"eventCatalog": events, "unlinkedRows": orphan, "endingRows": endings}
        js = "".join(f"const {key} = {json.dumps(value, ensure_ascii=False, allow_nan=False, indent=2)};\n"
                     for key, value in content.items())
        js += "const generatedEvents = eventCatalog.filter(event => !event.issues.length);\n"
        target = root / "events.generated.js"
        if not ids:
            raise ValueError("沒有合格事件，保留原檔")
        if target.exists() and not target.read_text(encoding="utf-8").startswith("const eventCatalog = ["):
            raise ValueError("無法辨識舊輸出，保留原檔")
        temp = target.with_suffix(".js.tmp")
        temp.write_bytes(js.encode())
        temp.replace(target)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    modes = parser.add_mutually_exclusive_group(required=True)
    for name in ("check", "dry-run", "build"):
        modes.add_argument("--" + name, dest="mode", action="store_const", const=name)
    build(ROOT, parser.parse_args().mode)
