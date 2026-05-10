export const demoProfile = {
  tier: "free" as const,
  completedLessons: ["market-foundations"],
  quizScores: {
    "market-foundations": 100
  }
};

export const demoStocks = [
  { symbol: "SPY", name: "S&P 500 ETF", price: 512.42, changePercent: 0.48 },
  { symbol: "QQQ", name: "Nasdaq 100 ETF", price: 438.11, changePercent: -0.21 },
  { symbol: "AAPL", name: "Apple Inc.", price: 189.73, changePercent: 0.92 },
  { symbol: "MSFT", name: "Microsoft Corp.", price: 421.88, changePercent: 0.31 }
];

export const demoCrypto = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin", price: 68240.12, changePercent: 1.84 },
  { id: "ethereum", symbol: "ETH", name: "Ethereum", price: 3440.55, changePercent: -0.76 },
  { id: "solana", symbol: "SOL", name: "Solana", price: 146.22, changePercent: 2.38 }
];

export const demoFilings = [
  { form: "10-K", company: "Apple Inc.", filedAt: "2026-05-02", accession: "demo-10k", description: "Annual report" },
  { form: "4", company: "Microsoft Corp.", filedAt: "2026-05-01", accession: "demo-form4", description: "Insider ownership change" },
  { form: "8-K", company: "NVIDIA Corp.", filedAt: "2026-04-29", accession: "demo-8k", description: "Current report" }
];
