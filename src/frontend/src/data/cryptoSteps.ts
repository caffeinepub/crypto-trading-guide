export interface CryptoStep {
  id: number;
  phase: string;
  phaseOrder: number;
  stepOrder: number;
  title: string;
  description: string;
  keyPoints: string[];
  youtubeVideoId: string;
}

export const CRYPTO_STEPS: CryptoStep[] = [
  // Phase 1: Getting Started
  {
    id: 1,
    phase: "Getting Started",
    phaseOrder: 1,
    stepOrder: 1,
    title: "What is Cryptocurrency?",
    description:
      "Learn the fundamentals of cryptocurrency, blockchain technology, and why crypto matters in today's financial world.",
    keyPoints: [
      "Cryptocurrency is a digital/virtual currency secured by cryptography",
      "Bitcoin was the first cryptocurrency, created in 2009",
      "Blockchain is the underlying technology — a decentralized ledger",
      "Unlike traditional money, crypto is not controlled by any government or bank",
    ],
    youtubeVideoId: "rYQgy8QDEBI",
  },
  {
    id: 2,
    phase: "Getting Started",
    phaseOrder: 1,
    stepOrder: 2,
    title: "Setting Up a Crypto Wallet",
    description:
      "Before you can trade, you need a wallet to store your crypto. Learn the different types of wallets and how to set one up safely.",
    keyPoints: [
      "Hot wallets (software) are online and convenient — good for trading",
      "Cold wallets (hardware) are offline and more secure — good for long-term holding",
      "Never share your seed phrase or private key with anyone",
      "Popular hot wallets: MetaMask, Trust Wallet, Coinbase Wallet",
    ],
    youtubeVideoId: "d8IBpfs9bf4",
  },
  {
    id: 3,
    phase: "Getting Started",
    phaseOrder: 1,
    stepOrder: 3,
    title: "Choosing a Crypto Exchange",
    description:
      "A crypto exchange is where you buy, sell, and trade cryptocurrencies. Learn how to evaluate and choose the right exchange.",
    keyPoints: [
      "Centralized exchanges (CEX): Binance, Coinbase, Kraken — beginner-friendly",
      "Decentralized exchanges (DEX): Uniswap, PancakeSwap — no KYC required",
      "Check fees, security history, supported coins, and user reviews",
      "Always enable 2FA (two-factor authentication) on your account",
    ],
    youtubeVideoId: "ixLkMJDfpgA",
  },
  {
    id: 4,
    phase: "Getting Started",
    phaseOrder: 1,
    stepOrder: 4,
    title: "Buying Your First Crypto",
    description:
      "Step-by-step guide on how to fund your account and make your very first cryptocurrency purchase.",
    keyPoints: [
      "Complete KYC (identity verification) on the exchange",
      "Fund your account via bank transfer, card, or P2P",
      "Start with well-known coins like Bitcoin (BTC) or Ethereum (ETH)",
      "Only invest what you can afford to lose",
    ],
    youtubeVideoId: "GmOzih6I1zs",
  },
  // Phase 2: Understanding Markets
  {
    id: 5,
    phase: "Understanding Markets",
    phaseOrder: 2,
    stepOrder: 1,
    title: "Reading Crypto Charts",
    description:
      "Charts are the language of trading. Learn how to read candlestick charts and understand price action.",
    keyPoints: [
      "Candlestick charts show open, high, low, and close prices",
      "Green candles = price went up; Red candles = price went down",
      "Timeframes: 1m, 5m, 1h, 4h, 1D — longer timeframes = more reliable signals",
      "Support levels = price floor; Resistance levels = price ceiling",
    ],
    youtubeVideoId: "pChFqBc3cMk",
  },
  {
    id: 6,
    phase: "Understanding Markets",
    phaseOrder: 2,
    stepOrder: 2,
    title: "Market Orders vs Limit Orders",
    description:
      "Understand the difference between order types and when to use each one to maximize your trading efficiency.",
    keyPoints: [
      "Market order: buys/sells immediately at the current price",
      "Limit order: sets a specific price you want to buy or sell at",
      "Stop-loss order: automatically sells if price drops to a set level",
      "Take-profit order: automatically sells when price reaches your target",
    ],
    youtubeVideoId: "MmGZmlHjIRs",
  },
  {
    id: 7,
    phase: "Understanding Markets",
    phaseOrder: 2,
    stepOrder: 3,
    title: "Technical Analysis Basics",
    description:
      "Technical analysis uses historical price data and indicators to predict future price movements.",
    keyPoints: [
      "Trend lines show the direction the market is moving",
      "Moving Averages (MA) smooth out price to identify trends",
      "RSI (Relative Strength Index) shows if an asset is overbought or oversold",
      "MACD helps identify momentum and trend changes",
    ],
    youtubeVideoId: "eynxyoKgpng",
  },
  {
    id: 8,
    phase: "Understanding Markets",
    phaseOrder: 2,
    stepOrder: 4,
    title: "Fundamental Analysis in Crypto",
    description:
      "Beyond charts, understand how to evaluate a crypto project's real value — the team, technology, and tokenomics.",
    keyPoints: [
      "Read the project's whitepaper to understand its purpose and roadmap",
      "Research the team and their track record",
      "Tokenomics: total supply, circulating supply, inflation/deflation model",
      "Community size and developer activity on GitHub are strong signals",
    ],
    youtubeVideoId: "0Qm4RgqXDqE",
  },
  // Phase 3: Executing Trades
  {
    id: 9,
    phase: "Executing Trades",
    phaseOrder: 3,
    stepOrder: 1,
    title: "How to Place Your First Trade",
    description:
      "Put theory into practice. Walk through placing a real trade on an exchange step by step.",
    keyPoints: [
      "Choose a trading pair (e.g., BTC/USDT)",
      "Decide your position size — never go all-in on one trade",
      "Set a limit order below current price for a better entry",
      "Always set a stop-loss before entering a trade",
    ],
    youtubeVideoId: "Yb6825iv0Vk",
  },
  {
    id: 10,
    phase: "Executing Trades",
    phaseOrder: 3,
    stepOrder: 2,
    title: "Spot Trading vs Futures Trading",
    description:
      "Understand the difference between buying actual crypto (spot) and trading contracts (futures), and which is right for you.",
    keyPoints: [
      "Spot trading: you own the actual cryptocurrency",
      "Futures trading: you trade contracts on price — can use leverage",
      "Leverage amplifies gains AND losses — extremely risky for beginners",
      "Start with spot trading until you have consistent profitability",
    ],
    youtubeVideoId: "E8v_-Ux1bpE",
  },
  // Phase 4: Risk Management
  {
    id: 11,
    phase: "Risk Management",
    phaseOrder: 4,
    stepOrder: 1,
    title: "The Importance of Stop-Loss",
    description:
      "A stop-loss is your most important risk management tool. Learn how to set one correctly on every trade.",
    keyPoints: [
      "A stop-loss automatically exits your trade if price moves against you",
      "Never move your stop-loss further away from entry — only tighten it",
      "Risk no more than 1-2% of your portfolio on a single trade",
      "Set stop-losses below key support levels, not at round numbers",
    ],
    youtubeVideoId: "a_4lsQ4RenM",
  },
  {
    id: 12,
    phase: "Risk Management",
    phaseOrder: 4,
    stepOrder: 2,
    title: "Portfolio Diversification",
    description:
      "Don't put all your eggs in one basket. Learn how to spread risk across different assets and sectors.",
    keyPoints: [
      "Diversify across large-caps (BTC, ETH) and mid-caps",
      "Avoid having more than 20-30% in a single asset",
      "Keep some holdings in stablecoins (USDT, USDC) for opportunities",
      "Rebalance your portfolio periodically to maintain target allocations",
    ],
    youtubeVideoId: "mWgXTKGXKXo",
  },
  {
    id: 13,
    phase: "Risk Management",
    phaseOrder: 4,
    stepOrder: 3,
    title: "Avoiding Common Crypto Scams",
    description:
      "The crypto space is full of scams. Learn to identify and avoid the most common ones to protect your funds.",
    keyPoints: [
      "Rug pulls: devs abandon a project and take all the liquidity",
      "Phishing: fake websites and emails that steal your login or seed phrase",
      "Pump and dump: influencers hype a coin to sell their bags at the top",
      "If it sounds too good to be true (guaranteed returns), it's a scam",
    ],
    youtubeVideoId: "h-wCTjBK6jI",
  },
  // Phase 5: Advanced Strategies
  {
    id: 14,
    phase: "Advanced Strategies",
    phaseOrder: 5,
    stepOrder: 1,
    title: "Dollar-Cost Averaging (DCA)",
    description:
      "One of the safest long-term strategies. Learn how investing a fixed amount regularly removes the stress of timing the market.",
    keyPoints: [
      "DCA means buying a fixed dollar amount on a regular schedule",
      "Removes emotional decision-making and market timing stress",
      "Over time, you accumulate more coins when prices are low",
      "Works best for Bitcoin and Ethereum as long-term holds",
    ],
    youtubeVideoId: "rH0KMpvIxio",
  },
  {
    id: 15,
    phase: "Advanced Strategies",
    phaseOrder: 5,
    stepOrder: 2,
    title: "Building a Long-Term Crypto Strategy",
    description:
      "Combine everything you've learned into a consistent, repeatable trading and investing strategy for long-term success.",
    keyPoints: [
      "Define your goals: are you a trader or long-term investor?",
      "Keep a trading journal to track your trades and learn from mistakes",
      "Never trade based on emotion — stick to your strategy",
      "Continuously educate yourself — the market is always evolving",
    ],
    youtubeVideoId: "GHOKFoUDtnQ",
  },
];

export const PHASES = [
  { name: "Getting Started", order: 1, color: "gold" },
  { name: "Understanding Markets", order: 2, color: "teal" },
  { name: "Executing Trades", order: 3, color: "gold" },
  { name: "Risk Management", order: 4, color: "teal" },
  { name: "Advanced Strategies", order: 5, color: "gold" },
];

export function getPhaseSteps(phase: string): CryptoStep[] {
  return CRYPTO_STEPS.filter((s) => s.phase === phase).sort(
    (a, b) => a.stepOrder - b.stepOrder,
  );
}

export function getGlobalStepIndex(stepId: number): number {
  return CRYPTO_STEPS.findIndex((s) => s.id === stepId);
}
