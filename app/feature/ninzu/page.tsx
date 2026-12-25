import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FeatureTabs } from "@/components/FeatureTabs";
import { blockTotals } from "@/lib/yosen";
import { ACCOUNT_FACTORS, GP_VOTES, MAX_MULTIPLIER, MAX_TICKETS, SCENARIOS, VOTERS_2025, peopleFor } from "@/lib/ninzu";

export const metadata: Metadata = { title: "特集8：14万8183票は、何人分か" };

const fmt = (n: number) => Math.round(n).toLocaleString();
const pct = (n: number) => `${((n / VOTERS_2025) * 100).toFixed(1)}%`;

export default function NinzuPage() {
  const floor3x = GP_VOTES / (MAX_TICKETS * MAX_MULTIPLIER);
  const floor1x = GP_VOTES / MAX_TICKETS;
  const ceiling200 = 200 * MAX_TICKETS * MAX_MULTIPLIER;
  const blocks = [...blockTotals()].sort((a, b) => b.perSlot - a.perSlot);
  const south = blocks.find((b) => b.name === "南関東");
  const kyushuSouth = blocks.find((b) => b.name === "九州南・沖縄");
  return (
    <>
      <Breadcrumbs items={[{ label: "全国", href: "/" }, { label: "特集", href: "/feature" }, { label: "特集8" }]} />
      <FeatureTabs current={8} />
      <h1>特集8：14万8183票は、何人分か</h1>
      <p className="hint">非公式の試算 · @rego0701 · 2026年12月25日</p>

      <section className="section card prose">
        <p><strong>グランプリに必要だったのは「200人」ではなく、推定「約1,600〜5,700人」でした。</strong></p>
        <p><Link href="/feature/kotae">特集7</Link>では、14万8183票の後ろにいた人を物語として想像しました。今回は同じ数字を、計算で見ていきます。投票のルールだけで言えることと、仮定を置いて広げることを分けて書きます。</p>
      </section>

      <section className="section card prose">
        <h2>結論</h2>
        <ul>
          <li>投票のルールだけで言える最低ラインは<strong>約{fmt(floor3x)}人</strong>（1人1アカウントとして計算）</li>
          <li>仮定を置いた試算では<strong>約1,600〜5,700人</strong>、中心は約2,700人</li>
          <li>2025年の投票参加（約51万人）を物差しにすると、全投票者の<strong>約0.3〜1.1%</strong></li>
          <li>200人の時点で取れる票は最大でも{fmt(ceiling200)}票。グランプリはその約{(GP_VOTES / ceiling200).toFixed(1)}倍</li>
        </ul>
      </section>

      <section className="section card prose">
        <h2>1. 投票のルールだけで言えること</h2>
        <p>1人が1人のキャストに入れられるのは最大{MAX_TICKETS}枚。ネット予約の倍率は最大{MAX_MULTIPLIER}倍。1人あたり最大{MAX_TICKETS * MAX_MULTIPLIER}票です。</p>
        <p><strong>14万8183票 ÷ 150票 ＝ 約{fmt(floor3x)}人</strong></p>
        <p>全員が50枚を使い切り、全員が3倍だったという、実際にはありえない条件でも{fmt(floor3x)}人は必要です。倍率なしなら約{fmt(floor1x)}人。ここまでは、得票数と投票のルールだけで出る数字です。</p>
        <p className="hint">※1人1アカウントとして計算しています。1人が複数のアカウントで投票していれば、実際の人数はこれより少なくなります。</p>
      </section>

      <section className="section card prose">
        <h2>2. 仮定を置いた試算</h2>
        <p>実際には、全員が50枚入れるわけでも、全員が3倍を持っているわけでもありません。「1人あたりの平均枚数」と「平均倍率」を3段階で振りました。</p>
        <div className="table-wrap">
          <table className="feature-table">
            <thead><tr><th>シナリオ（仮定）</th><th>平均枚数</th><th>平均倍率</th><th>1人あたり</th><th>必要な人数</th></tr></thead>
            <tbody>
              {SCENARIOS.map((s) => (
                <tr key={s.name}>
                  <td>{s.name}</td>
                  <td className="nowrap">{s.tickets}枚</td>
                  <td className="nowrap">{s.multiplier}倍</td>
                  <td className="nowrap">約{Math.round(s.tickets * s.multiplier)}票</td>
                  <td className="nowrap">約{fmt(peopleFor(s.tickets, s.multiplier))}人</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>どの形でも「数千人規模」。<strong>200人の日本代表ラインとは、桁がひとつ違います。</strong></p>
      </section>

      <section className="section card prose">
        <h2>3. 複数アカウントを考えると</h2>
        <p>1人が複数のアカウントを持っているケースがあるとすれば、「アカウント数」と「実際の人数」はずれます。1人が平均何アカウントを使うかを、全体の補正係数として振りました。</p>
        <div className="table-wrap">
          <table className="feature-table">
            <thead><tr><th>シナリオ</th>{ACCOUNT_FACTORS.map((f) => <th key={f}>{f.toFixed(1)}アカウント</th>)}</tr></thead>
            <tbody>
              {SCENARIOS.map((s) => (
                <tr key={s.name}>
                  <td>{s.name}</td>
                  {ACCOUNT_FACTORS.map((f) => <td key={f} className="nowrap">約{fmt(peopleFor(s.tickets, s.multiplier, f))}人</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>係数を1.2にしても、ずれは2割弱。「数千人規模」という結論は変わりません。</p>
        <p className="hint">これは全体の人数を見積もるための補正で、特定のキャストや店舗について言っているものではありません。</p>
      </section>

      <section className="section card prose">
        <h2>4. 全体の中での大きさ</h2>
        <p>2025年の投票参加は約51万人と紹介されています（2026年の数字は未発表）。これを物差しにすると、グランプリに入れたのは全投票者の約{pct(peopleFor(40, 2.3))}〜{pct(peopleFor(20, 1.3))}。<strong>100人に1人もいない計算です。</strong></p>
        <p>裏を返せば、総選挙は「全体の人気」より、「自分に入れてくれる数千人をどう集めるか」の勝負だといえそうです。</p>
      </section>

      <section className="section card prose">
        <h2>5. ブロックの枠と、前回の試算</h2>
        <p>神15は、東京3人、関西・東海・北海道東北が2人ずつ、ほかのブロックが1人ずつ。南関東は約{fmt(south?.perSlot ?? 0)}人で1枠、九州南・沖縄は約{fmt(kyushuSouth?.perSlot ?? 0)}人で1枠でした（<Link href="/feature/kotae">特集7</Link>）。</p>
        <p>どのブロックからも神15には出られますが、そこまでの競争の濃さはブロックで大きく違います。今年は関西がグランプリと準グランプリを占めました。人の多い地域ほど上も厚い、という見方と矛盾しない結果です。</p>
      </section>

      <section className="section card prose">
        <h2>わかること／わからないこと</h2>
        <p><strong>わかること</strong></p>
        <ul>
          <li>グランプリの得票：14万8183票</li>
          <li>1人最大50枚、倍率は最大3倍、同じキャストへは1日10枚まで</li>
          <li>神15の顔ぶれと、ブロックごとの枠</li>
        </ul>
        <p><strong>わからないこと</strong></p>
        <ul>
          <li>2026年の投票者数・総票数</li>
          <li>グランプリ以外の票数</li>
          <li>平均枚数・倍率の実際の分布、複数アカウントの実態</li>
        </ul>
        <p>「○人から△票」と公開しているキャストさんの数字が集まれば、「1人あたり何票」を実際の数字で置き換えられます。</p>
      </section>

      <section className="section card prose">
        <h2>この記事の限界と出典</h2>
        <p>非公式の試算で、主催者や掲載店舗とは関係ありません。シナリオの枚数・倍率・アカウント係数は仮定です。51万人は2025年の数字で、2026年の投票者数ではありません。</p>
        <ul>
          <li><a href="https://ins-press.com/topic-4386" target="_blank" rel="noopener noreferrer nofollow ugc">グランプリの結果と票数（アインズプレス）</a></li>
          <li><a href="https://www.hgjn-help.com/faq/show/13558?site_domain=heavennet_faq" target="_blank" rel="noopener noreferrer nofollow ugc">チケットの枚数と倍率（ヘブンネットのよくある質問）</a></li>
          <li><a href="https://cityheaven-tv.knip.jp/channels/missheaven" target="_blank" rel="noopener noreferrer nofollow ugc">2025年「51万人が選んだ」（ヘブンTV）</a></li>
          <li><a href="https://link-f.biz/archives/25125" target="_blank" rel="noopener noreferrer nofollow ugc">ブロック別の神15の枠数（ヘブンnavi）</a></li>
          <li><Link href="/feature/kotae">特集7：14万8183票。「200人の壁」は入口だった</Link></li>
        </ul>
      </section>
    </>
  );
}
