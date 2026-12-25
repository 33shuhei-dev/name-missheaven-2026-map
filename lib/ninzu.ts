/** 特集8の試算に使う数字と計算（非公式の試算） */
/** グランプリの得票（アインズプレス） */
export const GP_VOTES = 148183;
/** 1人が1人のキャストに入れられる最大枚数・最大倍率 */
export const MAX_TICKETS = 50;
export const MAX_MULTIPLIER = 3;
/** 2025年の投票参加の目安（ヘブンTVの動画タイトル「51万人が選んだ」） */
export const VOTERS_2025 = 510000;

/** 仮定のシナリオ：1人あたりの平均枚数と平均倍率 */
export const SCENARIOS = [
  { name: "濃いファンが多い", tickets: 40, multiplier: 2.3 },
  { name: "中心", tickets: 30, multiplier: 1.8 },
  { name: "広く薄く", tickets: 20, multiplier: 1.3 },
] as const;

/** 1人が平均何アカウントを使うか（全体の補正係数） */
export const ACCOUNT_FACTORS = [1.0, 1.1, 1.2] as const;

export function peopleFor(tickets: number, multiplier: number, factor = 1): number {
  return GP_VOTES / (tickets * multiplier) / factor;
}
