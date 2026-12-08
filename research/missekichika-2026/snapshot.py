"""公式特設ページの「その時点の掲載」をそのまま保存する（既存ファイルは上書きしない）。
使い方: python3 -I snapshot.py OUTDIR
- 取得したHTMLを gzip で保存し、各ページの取得時刻（日本時間・秒まで）、HTTPステータス、サイズ、SHA-256 を manifest.json に記録する
- 対象: 特設トップ、風俗の6エリア、6エリア×8部門、メンエストップ、メンエスの6エリア、参加店舗一覧（全体と6エリア）
- 1リクエストごとに1.5秒あける。ログインや制限の回避はしない
"""
import gzip, hashlib, json, os, subprocess, sys, time, datetime

OUT = sys.argv[1]
if os.path.exists(os.path.join(OUT, "manifest.json")):
    raise SystemExit(f"{OUT} には既に保存があります（上書きしない）")
os.makedirs(os.path.join(OUT, "html"), exist_ok=True)
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
B = "https://ranking-deli.jp/missekichika/"
AREAS = ["hokkaido_tohoku", "kanto", "chubu", "kansai", "chugoku_shikoku", "kyushu_okinawa"]
CATS = [1, 2, 3, 4, 6, 7, 8, 9]
urls = [B] + [f"{B}{a}/" for a in AREAS] + [f"{B}{a}/category{c}/" for a in AREAS for c in CATS]
urls += [f"{B}menesth/"] + [f"{B}menesth/{a}/" for a in AREAS]
urls += [f"{B}2026/list/"] + [f"{B}2026/list/{a}/" for a in AREAS]
JST = datetime.timezone(datetime.timedelta(hours=9))
pages = []
for u in urls:
    started = datetime.datetime.now(JST)
    r = subprocess.run(["curl", "-sS", "-L", "--compressed", "--max-time", "60", "-A", UA, "-w", "\n__HTTP__%{http_code}", u], capture_output=True)
    body, _, code = r.stdout.rpartition(b"\n__HTTP__")
    done = datetime.datetime.now(JST)
    name = u.replace(B, "").strip("/").replace("/", "_") or "top"
    with gzip.open(os.path.join(OUT, "html", name + ".html.gz"), "wb") as f:
        f.write(body)
    pages.append(dict(url=u, file=f"html/{name}.html.gz", fetchedAt=done.isoformat(timespec="seconds"), status=int(code or 0),
                      bytes=len(body), sha256=hashlib.sha256(body).hexdigest(), error=r.stderr.decode()[:200] or None))
    print(done.strftime("%H:%M:%S"), code.decode(), len(body), u, flush=True)
    time.sleep(1.5)
json.dump(dict(purpose="ミス駅ちか総選挙2026 全国決勝の掲載状況（締め切り前）", deadline="2026-12-08T14:59:00+09:00", pages=pages),
          open(os.path.join(OUT, "manifest.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("pages", len(pages), "errors", sum(1 for p in pages if p["status"] != 200))
