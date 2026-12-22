import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FeatureTabs } from "@/components/FeatureTabs";
import { blockTotals } from "@/lib/yosen";

export const metadata: Metadata = { title: "特集7：14万8183票。「200人の壁」は入口だった" };

const LAYERS = [
  ["最後まで走る人", "300人", "50枚・3倍", "4万5000"],
  ["何度も戻ってくる人", "1000人", "30枚・2倍", "6万"],
  ["一度は力を貸す人", "約4300人", "10枚・1倍", "約4万3000"],
] as const;

export default function KotaePage() {
  const blocks = [...blockTotals()].sort((a, b) => b.perSlot - a.perSlot);
  return (
    <>
      <Breadcrumbs items={[{ label: "全国", href: "/" }, { label: "特集", href: "/feature" }, { label: "特集7" }]} />
      <FeatureTabs current={7} />
      <h1>特集7：14万8183票。「200人の壁」は入口だった</h1>
      <p className="hint">非公式の考察 · @rego0701 · 2026年12月22日</p>

      <section className="section card prose">
        <p><strong>14万8183票の向こうに、何人いたのか。</strong></p>
        <p>この記事の出発点は、この票数です。ここから先の内訳や日ごとの動きは、数字を手がかりにした<strong>予測と想像</strong>で、実際の記録ではありません。</p>
        <p>一票は、誰かがスマホを開いた一回です。通勤の電車かもしれないし、眠る前の布団の中かもしれない。14万8183という数字は、そんな小さな場面が何万回も重なってできています。</p>
      </section>

      <section className="section card prose">
        <h2>三度目の冬</h2>
        <p>2024年、あと一人。</p>
        <p>2025年も、あと一人。</p>
        <p>そして2026年、南星聖来さん（クラブブレンダ難波店）の前には、もう誰もいませんでした。（<a href="https://ins-press.com/topic-4386" target="_blank" rel="noopener noreferrer nofollow ugc">アインズプレス</a>）</p>
        <p>準グランプリは、十分に大きな称号です。それでも「次こそ」と言うには、もう一年を丸ごと走り直さなければなりません。去年入れてくれた人が、今年もいるとは限らない。有料会員の上限は半分になり、前と同じ戦い方は使えない。</p>
        <p>その条件で、一番上に届きました。</p>
      </section>

      <section className="section card prose">
        <h2>予測：票の後ろにいた5600人</h2>
        <p>たとえば、こんな3つの層だったのかもしれません。</p>
        <div className="table-wrap">
          <table className="feature-table">
            <thead><tr><th>層（想像）</th><th>人数</th><th>1人の入れ方</th><th>票</th></tr></thead>
            <tbody>
              {LAYERS.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>合わせて約5600人。大きなライブハウス2軒分ほどの人数です。</p>
        <p>注目したいのは一番下の層です。熱心な300人だけでは、3分の1にも届きません。<strong>勝敗を分けたのは、「1回だけなら」と動いた数千人だった。</strong>これが予測の中心です。</p>
        <p>300人の側にも、想像できる景色があります。自分の50枚を使い切ったら、もうできることは少ない。残るのは、誰かに頼むことだけ。告知を広める、入れ方を教える、締め切りを知らせる。<strong>票を入れる人から、票を連れてくる人へ。</strong>上限が下がった年は、この役回りの重みが増したはずです。</p>
        <p>4300人の側は、名前も知られないまま通り過ぎたかもしれません。けれど一人の10枚が、4300回集まれば4万票を超えます。</p>
      </section>

      <section className="section card prose">
        <h2>予測：勝負の7日間</h2>
        <p><strong>初日、約2万5000票。</strong>待っていた人たちが一斉に入れ、順位は見えないまま、勝負が始まる。</p>
        <p><strong>2日目から5日目、1日約1万5000票。</strong>静かに見える時間。けれど平均すれば、6秒に1票が積まれ続ける。</p>
        <p><strong>6日目、約2万票。</strong>「まだ入れていない」が合言葉になる。</p>
        <p><strong>最終日、約4万3000票。</strong>2秒に1票。相手が今どこにいるのか、誰にも分からないまま。</p>
        <p>この形なら、最後の一日だけで全体の約3割が動いたことになります。途中の順位は分かりません。勝っているのか、負けているのかも見えない。だからどの陣営も「まだ足りないかもしれない」と思いながら、最後の一票まで入れ続けたのではないでしょうか。</p>
        <p>投票が締まったあと、結果発表までの時間は長かったはずです。もう増やすことも、取り戻すこともできない。できるのは、待つことだけでした。</p>
      </section>

      <section className="section card prose">
        <h2>予測：半分になったルールで、何が起きたか</h2>
        <p>有料会員のチケットの上限は、100枚から50枚になりました。それでも1位の票は、去年の約15万票（本文は未確認）からほとんど減っていません。<Link href="/feature">特集1</Link>の換算「7万5000〜15万票」の、ほぼ天井です。</p>
        <p>考えられる筋書きは一つ。1人が出せる力が小さくなったぶん、<strong>隣の人に声がかかった。</strong>「あなたの50枚も貸して」が何百回も繰り返され、応援の輪が縦ではなく横に広がった。</p>
        <p>もしそうなら、来年の頂点を決めるのは、一番熱い人の熱さより、その熱が何人に移るかです。</p>
        <p>来年に向けて予測するなら、差がつくのは投票が始まる前です。開始の日に何人が待っているか。入れ方を知らない人に、誰が教えるか。7日間の勝負は、その前の一年でかなり決まるのかもしれません。</p>
      </section>

      <section className="section card prose">
        <h2>神15は、15人中9人が新しい顔</h2>
        <p>南星聖来さん、天音ときさん、りょうさん、美咲ゆめさん、愛加ゆらさん、みちるさん。去年の神15にも名前があったのはこの6人。</p>
        <p>残る9つの席は、なゆさん、桃香ほたるさん、もえさん、かれんさん、あゆんぽさん、あずきさん、凰華まゆきさん、ひな・SPさん、☆Aquaさん（<a href="https://cityheaven-tv.knip.jp/" target="_blank" rel="noopener noreferrer nofollow ugc">ヘブンTV</a>の掲載一覧、順不同）。</p>
        <p><strong>名前の6割が、去年と違いました。</strong></p>
        <p>神15の票数は分かっていません。仮に下位が1位の2割でも約3万票で、200人が最大条件で入れた数と同じです（仮定の試算）。</p>
        <p>新しい9人の後ろには、席を譲った人がいます。一度選ばれたことは、次の年の約束にはなりません。反対に言えば、去年名前がなかった人にも、扉は開いていました。</p>
      </section>

      <section className="section card prose">
        <h2>一番狭い門は、南関東</h2>
        <p>神15はブロックごとに選ばれます。南関東は<strong>733人で1枠</strong>。九州南・沖縄は277人で1枠。同じ「神15」でも、競う人数は約2.6倍違いました。</p>
        <div className="table-wrap">
          <table className="feature-table">
            <thead><tr><th>ブロック</th><th>1枠あたりの本選進出者</th></tr></thead>
            <tbody>
              {blocks.map((b) => (
                <tr key={b.name}><td>{b.name}</td><td className="nowrap">約{Math.round(b.perSlot).toLocaleString()}人</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>枠数は<a href="https://link-f.biz/archives/25125" target="_blank" rel="noopener noreferrer nofollow ugc">ヘブンnavi</a>の報道、進出者数は<Link href="/feature/yosen">特集3</Link>の集計です。</p>
        <p>南関東の1枠には、733人の「もしかして」がありました。隣のブロックなら届いた票数で、届かなかった人もいたかもしれません。全国の一つの順位表では見えない戦いが、10のブロックそれぞれにあった。そう想像すると、神15の15人の並びも少し違って見えてきます。</p>
      </section>

      <section className="section card prose">
        <p><strong>200人を集めた人も、その先を走った人も、応援した人も。お疲れさまでした。</strong></p>
        <p>今回は、14万票という数字を中心に独自考察をした記事です。</p>
        <p>他にもデータが入り次第、報告したいと思います。</p>
        <p><strong>来年の準備は、もう始まっているかも…………</strong></p>
      </section>

      <section className="section card prose">
        <h2>この記事の限界と出典</h2>
        <p>非公式の考察で、主催者や掲載店舗とは関係ありません。票の内訳、投票した人数、倍率の利用状況は公開情報では確認できていません。1位の票数は所属グループ系の記事によるもので、去年の約15万票は本文を直接確認できていない数字です。</p>
        <ul>
          <li><a href="https://ins-press.com/topic-4386" target="_blank" rel="noopener noreferrer nofollow ugc">グランプリの結果と票数（アインズプレス）</a></li>
          <li><a href="https://link-f.biz/archives/25125" target="_blank" rel="noopener noreferrer nofollow ugc">ブロック別の神15の枠数（ヘブンnavi）</a></li>
          <li><a href="https://cityheaven-tv.knip.jp/" target="_blank" rel="noopener noreferrer nofollow ugc">神15の一覧（ヘブンTV）</a></li>
          <li><Link href="/feature">特集1：票は分散する</Link></li>
        </ul>
      </section>
    </>
  );
}
