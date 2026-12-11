"""決勝の入賞者を、11/27の決勝進出者（予選結果）と人物ID（girl_id）で照合する。
使い方: python3 -I results_compare.py AWARDS_RAW.json FINALS_2026-11-27_all.json OUT.json
区分（PLAN_2026-12-11_results.md）:
 A 予選順位も決勝順位も公開 / B 予選順位は非公開（その他ファイナリスト）・決勝順位は公開
 決勝順位がない人（C）は比べない。予選はエリア内の順位、決勝は全国の順位なので上下は比べない。"""
import json, sys, collections
aw = json.load(open(sys.argv[1])); fin = json.load(open(sys.argv[2]))["rows"]
byid = collections.defaultdict(list)
for x in fin: byid[x["girl_id"]].append(x)
out, nomatch = [], []
for r in aw["rows"]:
    pre = byid.get(r["girl_id"], [])
    if not pre: nomatch.append(r); cls = "未照合"
    else: cls = "A" if any(p["rank"] is not None for p in pre) else "B"
    out.append({**r, "class": cls, "prelim": [{k: p[k] for k in ("kind", "area", "division", "rank")} for p in pre]})
multi = collections.defaultdict(list)
for r in aw["rows"]: multi[r["girl_id"]].append((r["kind"], r["division"], r["rank"]))
dup = {g: v for g, v in multi.items() if len(v) > 1}
cnt = collections.Counter((o["kind"], o["class"]) for o in out)
res = {"checkedAt": aw["checkedAt"], "rows": out, "notInFinals": nomatch,
       "multipleAwards": [{"girl_id": g, "name": next(r["name"] for r in aw["rows"] if r["girl_id"] == g), "awards": v} for g, v in dup.items()],
       "counts": {f"{k}|{c}": n for (k, c), n in sorted(cnt.items())},
       "people": len(multi)}
json.dump(res, open(sys.argv[3], "w"), ensure_ascii=False, indent=1)
print(json.dumps({k: res[k] for k in ("counts", "people")}, ensure_ascii=False, indent=1))
print("notInFinals", len(nomatch)); print("multipleAwards", len(dup))
for d in res["multipleAwards"]: print(" ", d)
