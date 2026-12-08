"""決勝の掲載者を、保存したスナップショットから取り出し、11/27 の決勝進出者（予選結果）と照合する。
使い方: python3 -I final_parse.py SNAPSHOT_DIR FINALS_2026-11-27.json OUT.json
- 人物の照合は駅ちかの女の子の番号（girl_id）で行う
- 風俗：エリアの決勝ページ（/missekichika/{area}/）の部門ごとの欄。メンエス：メンエストップ（/missekichika/menesth/）のエリアごとの欄
- 予選の出場者一覧（部門ページ・メンエスのエリアページ）にまだ載っているかも記録する（「掲載から消えた」と「退店」は区別する）
"""
import gzip, html, json, re, sys, collections
SNAP, PRE, OUT = sys.argv[1:4]
man = json.load(open(f"{SNAP}/manifest.json", encoding="utf-8"))
at = {p["file"]: p["fetchedAt"] for p in man["pages"]}
A = {"hokkaido_tohoku": "北海道・東北", "kanto": "関東", "chubu": "中部", "kansai": "関西", "chugoku_shikoku": "中国・四国", "kyushu_okinawa": "九州・沖縄"}
SEC = {"delihel": "デリヘル", "health_soap": "ヘルス/ソープ", "wife_mature_woman": "人妻/熟女", "sister": "お姉さん", "gal": "ギャル/キレカワ",
       "loli": "ロリ", "tits": "おっぱい", "fuzoku": "風俗エステ"}
CAT = {1: "デリヘル", 2: "ヘルス/ソープ", 3: "人妻/熟女", 4: "お姉さん", 6: "ロリ", 7: "おっぱい", 8: "風俗エステ", 9: "ギャル/キレカワ"}
def rd(name): return gzip.open(f"{SNAP}/html/{name}.html.gz").read().decode("utf-8", "replace")
def items(sec):
    out = []
    for li in re.split(r'<li class="listItem', sec)[1:]:
        g = re.search(r'data-girl-id="(\d+)"', li)
        if not g: continue
        u = re.search(r'href="(https://ranking-deli\.jp/[a-z]+/area\d+/style\d+/\d+/\d+/)"', li)
        m = re.search(r'data-gtm-misseki="([^"]*)"', li)
        p = html.unescape(m.group(1)).split("_") if m else []
        out.append(dict(girl_id=g.group(1), girl_url=u.group(1) if u else "", name=p[0] if p else "", shop=p[1] if len(p) > 1 else "",
                        pref=p[2] if len(p) > 2 else "", station=p[3] if len(p) > 3 else ""))
    return out
cur = []
for a, an in A.items():
    b = rd(a)
    for sec in re.split(r'<section id="', b)[1:]:
        sid = sec.split('"')[0]
        for it in items(sec): cur.append(dict(kind="fuzoku", area=an, division=SEC[sid], fetchedAt=at[f"html/{a}.html.gz"], **it))
b = rd("menesth")
for sec in re.split(r"<section ", b)[1:]:
    sid = re.search(r'id="([a-z_]+)"', sec[:300]).group(1)
    for it in items(sec): cur.append(dict(kind="menesth", area=A[sid], division="メンズエステ", fetchedAt=at["html/menesth.html.gz"], **it))
# 予選の出場者一覧（部門ページ・メンエスのエリアページ）に今も載っている番号
listed = collections.defaultdict(set)
for a, an in A.items():
    for c, cn in CAT.items():
        for it in items(rd(f"{a}_category{c}")): listed[it["girl_id"]].add((an, cn))
    for it in items(rd(f"menesth_{a}")): listed[it["girl_id"]].add((an, "メンズエステ"))
pre = json.load(open(PRE, encoding="utf-8"))["rows"]
P = collections.defaultdict(list); C = collections.defaultdict(list)
for r in pre: P[r["girl_id"]].append(r)
for r in cur: C[r["girl_id"]].append(r)
key = lambda r: (r["area"], r["division"])
gone = [dict(r, stillInEntrantList=sorted(listed.get(r["girl_id"], ()))) for g in P if g not in C for r in P[g]]
new = [r for g in C if g not in P for r in C[g]]
changed = []
for g in set(P) & set(C):
    a, b2 = P[g][0], C[g][0]
    diffs = {k: (a.get(k), b2.get(k)) for k in ("area", "division", "girl_url", "shop", "name") if (a.get(k) or "") != (b2.get(k) or "")}
    if diffs: changed.append(dict(girl_id=g, diffs=diffs))
dup = {g: len(v) for g, v in C.items() if len(v) > 1}
res = dict(
    snapshot=SNAP, fetchedRange=[min(r["fetchedAt"] for r in cur), max(r["fetchedAt"] for r in cur)],
    counts=dict(prelimFinalists=len(P), currentRows=len(cur), currentUnique=len(C), gone=len(gone), added=len(new), changed=len(changed), duplicatesInCurrent=len(dup)),
    byCell=[dict(area=a, division=d, prelim=sum(1 for r in pre if key(r) == (a, d)), current=sum(1 for r in cur if key(r) == (a, d)))
            for a, d in sorted({key(r) for r in pre} | {key(r) for r in cur})],
    gone=gone, added=new, changed=changed, duplicates=dup, current=cur)
json.dump(res, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps(res["counts"], ensure_ascii=False))
print([c for c in res["byCell"] if c["prelim"] != c["current"]])
print("gone still listed in entrant pages:", sum(1 for r in gone if r["stillInEntrantList"]))
