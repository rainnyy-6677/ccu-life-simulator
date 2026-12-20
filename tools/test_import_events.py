import json
import unittest
import import_events as tool


class ImportTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        events, cls.rows, cls.orphan, _ = tool.read(tool.ROOT)
        cls.events = {e["id"]: e for e in events}

    def test_rows(self):
        source = json.loads((tool.ROOT / "data/endings_v3.json").read_text(encoding="utf-8-sig"))
        self.assertEqual(self.rows, source["ending_rows"])
        self.assertEqual(len(self.rows), 45)

    def test_playable_pool(self):
        pool = {e["id"] for e in self.events.values() if not e["issues"]}
        self.assertTrue({"SPE001", "ACA001", "SOC001"} <= pool)
        self.assertTrue(pool.isdisjoint({"SPE002", "CAM006", "TRA003", "FOD002"}))
        for key in pool:
            e = self.events[key]
            self.assertTrue(e["title"] and e["question"] and e["description"])
            self.assertGreaterEqual(sum(bool(c["outcomes"]) for c in e["choices"]), 2)
            for c in e["choices"]:
                for result in c["outcomes"]:
                    self.assertTrue(result["result"] or result.get("directEnding"))

    def test_probabilities(self):
        for e in self.events.values():
            for choice in e["choices"]:
                branches = choice["outcomes"]
                if branches:
                    self.assertEqual(sum(r["probability"] for r in branches), 100)
                    self.assertEqual(len({r["id"] for r in branches}), len(branches))

    def test_fod(self):
        a, b, c, d = self.events["FOD001"]["choices"]
        win, lose = b["outcomes"]
        self.assertEqual(win["effects"], dict(stress=-10, money=1124000000))
        self.assertEqual(lose["effects"], dict(stress=5, social=-10, money=-200))
        self.assertEqual(win["directEnding"]["text"], b["raw"][-1][3:])
        self.assertNotIn("directEnding", lose)
        self.assertFalse(d["outcomes"])
        self.assertEqual(a["outcomes"][0]["effects"]["stress"], 5)

    def test_direct_endings(self):
        direct = {r["directEnding"]["ending_id"]: (c, r) for e in self.events.values()
                  for c in e["choices"] for r in c["outcomes"] if "directEnding" in r}
        self.assertEqual(set(direct), {"FOD001-B1", "SPE001-C", "CAM003-A", "CAM010-B", "DOR003-C", "SOC006-B"})
        for key in ("SPE001-C", "CAM003-A", "CAM010-B", "DOR003-C", "SOC006-B"):
            choice, branch = direct[key]
            self.assertEqual(branch["directEnding"]["text"], choice["raw"][-1])
            self.assertEqual(branch["result"], choice["raw"][0])
        self.assertIsNone(direct["CAM003-A"][1]["result"])
        self.assertEqual(direct["DOR003-C"][1]["effects"], {"stress": -20, "money": 100000})
        self.assertEqual(direct["SOC006-B"][1]["effects"], {"money": -500})
        for event in ("DOR003", "SOC006"):
            self.assertFalse(self.events[event]["issues"])
            self.assertEqual([c["id"] for c in self.events[event]["choices"]], list("ABCD"))

    def test_four(self):
        rows = self.events["SOC001"]["choices"][0]["outcomes"]
        self.assertEqual([r["probability"] for r in rows], [25, 40, 20, 15])
        self.assertEqual(rows[2]["effects"], {"social": 20})

    def test_blank(self):
        self.assertEqual(tool.effect(None, ["A"]), {})
        self.assertEqual(tool.effect(0, ["A"]), {"A": 0})
        with self.assertRaises(ValueError):
            tool.effect("=SUM(1,2)", ["A"])

    def test_invalid_probability(self):
        with self.assertRaises(ValueError):
            tool.outcomes(["X", None, "A", "", "結果 ID：A1\n結果描述：x\n機率：90%\n結果 ID：A2\n結果描述：y\n機率：20%"])


if __name__ == "__main__":
    unittest.main()
