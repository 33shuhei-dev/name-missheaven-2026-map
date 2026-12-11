"""全国決勝の結果発表（2026-12-11）のスナップショットから入賞者を読み出す。
使い方: python3 -I results_parse.py SNAPSHOT_DIR OUT.json
- 全国総合: 特設トップ #ranking（総合N位の画像 alt、または「第 N 位」）
- バニラ賞: 特設トップ #vanilla（エリア名＋1名）
- 部門: /missekichika/categoryN/（全国の部門別結果）
- メンエス: /missekichika/menesth/ #ranking
公開されていない欄は空のまま（「受賞者なし」とは扱わない）。"""
import gzip, json, re, sys, os

DIV = {"category1": "デリヘル", "category2": "ヘルス/ソープ", "category3": "人妻/熟女", "category4": "お姉さん",
       "category6": "ロリ", "category7": "おっぱい", "category8": "風俗エステ", "category9": "ギャル/キレカワ"}
AREAS = ["北海道・東北", "関東", "中部", "関西", "中国・四国", "九州・沖縄"]

def clean(t):
    t = re.sub(r'<(script|style|noscript)[^>]*>.*?</\1>', ' ', t, flags=re.S)
    t = re.sub(r'<img[^>]*?alt="([^"]*)"[^>]*>', r' [IMG \1] ', t)
    t = re.sub(r'<a [^>]*data-girl-id="(\d+)"[^>]*>', r' <GID \1> ', t)
    t = re.sub(r'<(?!GID)[^>]+>', ' ', t)
    return re.sub(r'\s+', ' ', t)

def ranked(text):
    """ 順位の印のあとに最初に出る女の子IDを、その順位とする """
    toks = re.finditer(r'\[IMG 総合(\d+)位\]|第 (\d+) 位(?: ((?:%s))エリア)?|<GID (\d+)>' % "|".join(map(re.escape, AREAS)), text)
    out, cur = [], None
    for m in toks:
        if m.group(4):
            if cur is not None:
                out.append({"girl_id": m.group(4), "rank": cur[0], "area": cur[1]}); cur = None
        else:
            cur = (int(m.group(1) or m.group(2)), m.group(3))
    return out

def load(d, f):
    p = os.path.join(d, f)
    return gzip.open(p).read().decode("utf-8", "replace") if os.path.exists(p) else None

def shop(html, gid):
    m = re.search(r'data-gtm-misseki="([^"]*)"[^>]*data-girl-id="%s"' % gid, html)
    return m.group(1).split("_") if m else None

def main(d, out):
    top = load(d, "html/top.html.gz")
    man = json.load(open(os.path.join(d, "manifest.json")))
    extra = json.load(open(os.path.join(d, "extra/manifest.json")))
    fetched = {p["url"]: p["fetchedAt"] for p in man["pages"] + extra["pages"]}
    rows, cats, src = [], {}, {}
    def add(kind, items, html, division=None):
        for it in items:
            g = shop(html, it["girl_id"]) or []
            rows.append({"girl_id": it["girl_id"], "kind": kind, "rank": it["rank"], "division": division,
                         "area": it.get("area"), "name": g[0] if g else None, "shop": g[1] if len(g) > 1 else None,
                         "pref": g[2] if len(g) > 2 else None, "style": g[4] if len(g) > 4 else None})
    # 全国総合
    t = clean(top[top.index('id="ranking"'):top.index('id="vanilla"')])
    ov = ranked(t); add("overall", ov, top); cats["overall"] = "published" if ov else "pending"
    src["overall"] = "https://ranking-deli.jp/missekichika/"
    # バニラ賞
    v = top[top.index('id="vanilla"'):top.index('genreRankingTitle')]
    vv = []
    for blk in v.split('class="listItem"')[1:]:
        a = re.search(r'<div class="title">\s*([^<]+?)\s*</div>', blk); g = re.search(r'data-girl-id="(\d+)"', blk)
        if g: vv.append({"girl_id": g.group(1), "rank": None, "area": a.group(1) if a else None})
    add("vanilla", vv, top); cats["vanilla"] = "published" if vv else "pending"
    # 部門
    divcount = {}
    for c, name in DIV.items():
        h = load(d, "extra/%s.html.gz" % c)
        if not h or 'id="genreRanking"' not in h: divcount[name] = None; continue
        r = ranked(clean(h[h.index('id="genreRanking"'):]))
        r = [x for x in r if x["rank"] <= 15]
        add("division", r, h, name); divcount[name] = len(r)
    cats["division"] = "published" if all(divcount.values()) else ("partial" if any(divcount.values()) else "pending")
    # メンエス
    m = load(d, "html/menesth.html.gz")
    end = m.find('girls_section', m.index('id="ranking"'))
    me = ranked(clean(m[m.index('id="ranking"'):end if end > 0 else None]))
    add("mens-esthe", me, m, "メンズエステ"); cats["mens-esthe"] = "published" if me else "pending"
    # 総合の上位5人は画像だけでエリアが書かれていないので、ページの別の場所から埋めない（null のまま）
    res = {"checkedAt": fetched.get("https://ranking-deli.jp/missekichika/"), "categories": cats,
           "counts": {"overall": len(ov), "vanilla": len(vv), "division": divcount, "mens-esthe": len(me)},
           "sources": {"top": fetched.get("https://ranking-deli.jp/missekichika/"),
                       "menesth": fetched.get("https://ranking-deli.jp/missekichika/menesth/"),
                       **{DIV[c]: fetched.get("https://ranking-deli.jp/missekichika/%s/" % c) for c in DIV}},
           "rows": rows}
    json.dump(res, open(out, "w"), ensure_ascii=False, indent=1)
    print(json.dumps({k: res[k] for k in ("checkedAt", "categories", "counts")}, ensure_ascii=False, indent=1))

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
