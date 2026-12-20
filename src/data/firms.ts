export const CODE = 'JEW';

export interface Firm {
  /** Display name, also used as the text fallback when there is no logo. */
  name: string;
  /** Ticker-style symbol shown in the card header. */
  symbol: string;
  /** Affiliate link. */
  url: string;
  /**
   * Logo file name inside `public/logos/` (e.g. "apex.svg").
   * If omitted or the file doesn't exist, the card shows the styled name.
   */
  logo?: string;
  /**
   * Square logo file name inside `public/logos/`, shown in the scrolling ticker.
   * If omitted or the file doesn't exist, the ticker shows the symbol instead.
   */
  squareLogo?: string;
  /** 'big' = main card in the top grid, 'small' = compact card in the "More firms" list below. */
  size: 'big' | 'small';
  /** Which tab the firm shows under. */
  market: 'futures' | 'perps';
}

export const markets = [
  { id: 'futures', label: 'Futures' },
  { id: 'perps', label: 'Perps' },
] as const;

// Order here = order on the page.
export const firms: Firm[] = [
  { name: 'Take Profit Trader', symbol: 'TPT', url: 'https://takeprofittrader.com/?referralCode=JEW', logo: 'TakeProfitTrader-logo.png', squareLogo: 'TakeProfitTrader - logo - square.png', size: 'big', market: 'futures' },
  { name: 'Lucid Trading', symbol: 'LUCID', url: 'https://lucidtrading.com/ref/Jew', logo: 'lucid_logo.png', squareLogo: 'Lucid - logo - square.png', size: 'big', market: 'futures' },
  { name: 'Apex Trader Funding', symbol: 'APEX', url: 'https://apextraderfunding.com/member/aff/go/jewtrades?c=Jew', logo: 'apex-logo.png', squareLogo: 'APEX - logo - square.png', size: 'big', market: 'futures' },
  { name: 'Tradeify', symbol: 'TDFY', url: 'https://tradeify.co/?ref=Jew', logo: 'tradeify-logo.png', squareLogo: 'Tradeify - logo - square.png', size: 'big', market: 'futures' },
  { name: 'Funded Next', symbol: 'FNXT', url: 'https://fundednext.com/?fpr=JEW', logo: 'fundednext-logo.png', squareLogo: 'FundedNext - logo - square.png', size: 'big', market: 'futures' },
  { name: 'Traders Launch', symbol: 'TL', url: 'https://app.traderslaunch.com/auth/sign-up?ref=69b5f86e5f31ea2fd075b7f9', logo: 'traderslaunch-logo.png', squareLogo: 'Traders_Lunch - logo - square.png', size: 'big', market: 'futures' },
  { name: 'My Funded Perps', symbol: 'MFP', url: 'https://myfundedperpetuals.com/@JEW', logo: 'myfundedperps-logo.png', squareLogo: 'MyFundedPerps - logo - square.png', size: 'big', market: 'perps' },
  { name: 'My Funded Futures', symbol: 'MFFU', url: 'https://myfundedfutures.com/challenge?ref=4402', logo: 'mffu-logo.png', squareLogo: 'MyFundedFutures - logo - square.png', size: 'big', market: 'futures' },
  { name: 'Legends Trading', symbol: 'LEGENDS', url: 'https://thelegendstrading.com/?ref=JEW', logo: 'legendstrading-logo.png', squareLogo: 'Legends - logo - square.png', size: 'small', market: 'futures' },
  { name: 'BluSky Trading', symbol: 'BLUSKY', url: 'https://trader.blusky.pro/sign-up?referral_id=JEW', logo: 'blusky-logo.png', squareLogo: 'BluSky- logo - square.png', size: 'small', market: 'futures' },
  { name: 'E8 Markets', symbol: 'E8', url: 'https://e8markets.com/d/JEW', logo: 'e8markets-logo.png', squareLogo: 'e8_markets - logo - square.png', size: 'small', market: 'futures' },
  { name: 'Top One Futures', symbol: 'TOP1', url: 'https://toponefutures.com/?linkId=lp_707970&sourceId=jew&tenantId=toponefutures', logo: 'toponefutures-logo.png', squareLogo: 'topone - logo - square.png', size: 'small', market: 'futures' },
  { name: 'Blue Guardian', symbol: 'BG', url: 'https://blueguardian.com/?afmc=Jew', logo: 'blueguardian-logo.png', squareLogo: 'BlueGuardian - logo - square.png', size: 'small', market: 'futures' },
  { name: 'Vest Markets', symbol: 'VEST', url: 'https://next.vestmarkets.com/r/jew', logo: 'Vest-Markets-logo.png', squareLogo: 'Vest-Markets-logo-square.png', size: 'small', market: 'perps' },
  { name: 'Tradeify Perps', symbol: 'TDFYP', url: 'https://www.tradeifyperps.co/?ref=JEW', logo: 'Tradeify-perps-logo-.png', squareLogo: 'Tradeify-perps-logo-square.png', size: 'small', market: 'perps' },
];
