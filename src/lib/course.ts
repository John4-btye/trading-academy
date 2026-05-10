import {
  BarChart3,
  BookOpen,
  Brain,
  Building2,
  CandlestickChart,
  FileSearch,
  Landmark,
  LineChart,
  ShieldAlert,
  WalletCards
} from "lucide-react";

export type Tier = "free" | "pro";
export type TrackLevel = "beginner" | "intermediate" | "advanced";

export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  answer: number;
  explanation: string;
};

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  level: TrackLevel;
  tier: Tier;
  summary: string;
  outcomes: string[];
  sections: Array<{
    heading: string;
    body: string;
  }>;
  quiz: QuizQuestion[];
  sources: Array<{
    label: string;
    href: string;
  }>;
};

export const levelLabels: Record<TrackLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced"
};

export const levelIcons = {
  beginner: BookOpen,
  intermediate: BarChart3,
  advanced: Brain
};

export const lessons: Lesson[] = [
  {
    id: "market-foundations",
    title: "Market Foundations",
    minutes: 18,
    level: "beginner",
    tier: "free",
    summary: "Learn what markets are, why prices move, and how investors think about risk and return.",
    outcomes: ["Define stocks, bonds, funds, and crypto assets", "Explain risk vs. return", "Recognize speculation versus investing"],
    sections: [
      {
        heading: "What Markets Do",
        body: "Markets connect buyers and sellers. A stock represents ownership in a company, a bond represents a loan to an issuer, and funds bundle many securities into one product. Crypto assets are digital assets that can vary widely in design, risk, and legal treatment."
      },
      {
        heading: "Risk Comes First",
        body: "Every investment can lose money. A higher possible return usually comes with a higher chance of loss, volatility, complexity, or liquidity risk. Professional traders start by asking what can go wrong before asking what can go right."
      },
      {
        heading: "Education Before Action",
        body: "This academy teaches concepts and research habits. It does not tell you what to buy, sell, or hold. Your goal is to build a repeatable process for evaluating information."
      }
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does owning a share of stock generally represent?",
        choices: ["A loan to a company", "Partial ownership in a company", "A guaranteed return", "A government deposit"],
        answer: 1,
        explanation: "A stock is an equity security, meaning the holder owns a small stake in the issuing company."
      },
      {
        id: "q2",
        prompt: "Why should risk be considered before potential reward?",
        choices: ["Losses are impossible to recover from", "Risk determines whether an opportunity fits your situation", "Returns are fixed by regulators", "Crypto has no risk"],
        answer: 1,
        explanation: "Risk helps determine whether a product or strategy is suitable for a person's goals, horizon, and tolerance."
      }
    ],
    sources: [
      { label: "Investor.gov Introduction to Investing", href: "https://www.investor.gov/introduction-investing" },
      { label: "FINRA Investing Basics", href: "https://www.finra.org/investors/investing/investing-basics" }
    ]
  },
  {
    id: "orders-and-risk",
    title: "Orders, Risk, and Diversification",
    minutes: 24,
    level: "beginner",
    tier: "free",
    summary: "Understand common order types, position sizing, diversification, and why concentrated bets can hurt beginners.",
    outcomes: ["Compare market and limit orders", "Describe diversification", "Build a basic risk checklist"],
    sections: [
      {
        heading: "Order Types",
        body: "A market order prioritizes execution. A limit order sets a price boundary but may not fill. Stop orders can help define exits, but they are not guarantees in fast markets."
      },
      {
        heading: "Diversification",
        body: "Diversification spreads exposure across assets, sectors, and risk drivers. It does not remove risk, but it can reduce the impact of a single poor outcome."
      },
      {
        heading: "Position Sizing",
        body: "Position size decides how much a single decision can affect the account. Beginners often focus on being right; professionals focus on limiting damage when they are wrong."
      }
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What is the main tradeoff of a limit order?",
        choices: ["It guarantees profit", "It can control price but may not execute", "It avoids all volatility", "It replaces research"],
        answer: 1,
        explanation: "A limit order constrains the price, but the market may not reach that price."
      }
    ],
    sources: [{ label: "Investor.gov Asset Allocation and Diversification", href: "https://www.investor.gov/introduction-investing/getting-started/assessing-your-risk-tolerance" }]
  },
  {
    id: "financial-statements",
    title: "Reading Financial Statements",
    minutes: 32,
    level: "intermediate",
    tier: "pro",
    summary: "Use revenue, margins, cash flow, debt, and dilution to form better company questions.",
    outcomes: ["Read the income statement, balance sheet, and cash flow statement", "Identify red flags", "Connect filings to business quality"],
    sections: [
      {
        heading: "Three Statements",
        body: "The income statement shows performance over a period, the balance sheet shows financial position at a point in time, and the cash flow statement shows where cash came from and went."
      },
      {
        heading: "Quality of Earnings",
        body: "Profits are more durable when supported by cash flow, recurring revenue, sensible leverage, and transparent disclosures. One metric rarely tells the whole story."
      },
      {
        heading: "SEC Filings",
        body: "Public companies file annual, quarterly, and event reports through EDGAR. The goal is not to read everything; it is to learn where key risk and performance information lives."
      }
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Which statement is most directly focused on cash entering and leaving the business?",
        choices: ["Income statement", "Balance sheet", "Cash flow statement", "Proxy statement"],
        answer: 2,
        explanation: "The cash flow statement tracks operating, investing, and financing cash flows."
      }
    ],
    sources: [{ label: "SEC EDGAR Data Access", href: "https://www.sec.gov/edgar/searchedgar/accessing-edgar-data.htm" }]
  },
  {
    id: "insider-filings",
    title: "Insider Filings Without Hype",
    minutes: 28,
    level: "intermediate",
    tier: "pro",
    summary: "Learn what Forms 3, 4, and 5 can reveal, and why insider selling is not automatically bearish.",
    outcomes: ["Understand Forms 3, 4, and 5", "Recognize transaction codes", "Avoid over-reading insider sales"],
    sections: [
      {
        heading: "Legal Insider Transactions",
        body: "Corporate insiders such as officers, directors, and large shareholders must report certain holdings and transactions. These filings are public, but they do not automatically prove future stock direction."
      },
      {
        heading: "Common Codes",
        body: "Form 4 transaction codes include P for purchase and S for sale. Grants, option exercises, gifts, and tax withholding can appear too, so context matters."
      },
      {
        heading: "Interpretation Discipline",
        body: "Insider buying can be a useful research prompt. Selling may occur for taxes, diversification, liquidity, or planned trading programs. Treat filings as evidence to investigate, not a signal to copy."
      }
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What does a Form 4 generally report?",
        choices: ["Initial ownership only", "Changes in beneficial ownership", "Quarterly earnings", "A mutual fund prospectus"],
        answer: 1,
        explanation: "Form 4 reports changes in beneficial ownership and is commonly used for insider transaction updates."
      }
    ],
    sources: [{ label: "Investor.gov Insider Transactions", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-69" }]
  },
  {
    id: "day-trading-margin",
    title: "Day Trading and Margin Rules",
    minutes: 30,
    level: "intermediate",
    tier: "pro",
    summary: "Study margin, pattern day trader requirements, settlement, and why leverage can amplify losses.",
    outcomes: ["Define pattern day trading", "Explain margin calls", "Identify leverage risk"],
    sections: [
      {
        heading: "Pattern Day Trader Basics",
        body: "FINRA rules treat four or more day trades in five business days as pattern day trading when those day trades are more than 6 percent of total trades in that period."
      },
      {
        heading: "Minimum Equity",
        body: "Pattern day traders generally must maintain at least $25,000 in a margin account before day trading. Firms can apply stricter house rules."
      },
      {
        heading: "Leverage Risk",
        body: "Margin can magnify gains and losses. A strategy that looks profitable before borrowing costs, slippage, and stress may fail in real conditions."
      }
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What minimum equity is generally required for pattern day traders in a margin account?",
        choices: ["$2,000", "$10,000", "$25,000", "$100,000"],
        answer: 2,
        explanation: "FINRA states pattern day traders must generally maintain minimum equity of $25,000."
      }
    ],
    sources: [{ label: "FINRA Day Trading", href: "https://www.finra.org/investors/investing/investment-products/stocks/day-trading" }]
  },
  {
    id: "crypto-risk",
    title: "Crypto Market Risk",
    minutes: 34,
    level: "advanced",
    tier: "pro",
    summary: "Separate blockchain concepts, token economics, exchange risk, scams, and speculation.",
    outcomes: ["Explain crypto-specific risks", "Evaluate exchange and custody claims", "Spot common fraud patterns"],
    sections: [
      {
        heading: "Volatility and Structure",
        body: "Crypto assets can be exceptionally volatile and speculative. Tokens differ in governance, utility, supply mechanics, liquidity, and legal treatment."
      },
      {
        heading: "Platform Risk",
        body: "Exchanges, lending platforms, bridges, wallets, and custodians can introduce risks beyond token price. Proof-of-reserves claims are not the same as audited financial statements."
      },
      {
        heading: "Fraud Warnings",
        body: "Guaranteed returns, no-risk claims, secret trading systems, and pressure to move money quickly are major red flags."
      }
    ],
    quiz: [
      {
        id: "q1",
        prompt: "Which crypto claim should trigger extra skepticism?",
        choices: ["Prices can be volatile", "A token has supply rules", "Guaranteed high returns with little risk", "A blockchain records transactions"],
        answer: 2,
        explanation: "Guaranteed high returns with little or no risk are a classic fraud warning sign."
      }
    ],
    sources: [
      { label: "Investor.gov Crypto Asset Securities Alert", href: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/crypto-asset-securities" },
      { label: "CFTC Crypto Fraud Alert", href: "https://www.cftc.gov/ConsumerProtection/FraudAwarenessPrevention/CFTCFraudAdvisories/watch_out_for_digital_fraud.html" }
    ]
  },
  {
    id: "strategy-evaluation",
    title: "Evaluating a Trading Strategy",
    minutes: 38,
    level: "advanced",
    tier: "pro",
    summary: "Build a research workflow for hypotheses, backtest skepticism, risk limits, journaling, and review.",
    outcomes: ["Define a strategy hypothesis", "Avoid backtest traps", "Create a review loop"],
    sections: [
      {
        heading: "Hypothesis First",
        body: "A strategy should begin with a reason markets might reward the behavior. Without a hypothesis, a backtest can become curve fitting."
      },
      {
        heading: "Costs and Friction",
        body: "Trading costs, taxes, bid-ask spreads, slippage, borrowing costs, and position limits can erase paper returns."
      },
      {
        heading: "Journal and Review",
        body: "A journal captures the setup, rationale, risk, outcome, and post-trade review. The goal is to improve decision quality, not just celebrate winners."
      }
    ],
    quiz: [
      {
        id: "q1",
        prompt: "What is a common problem with backtests?",
        choices: ["They include too much uncertainty", "They can be overfit to past data", "They always include taxes", "They remove all emotion"],
        answer: 1,
        explanation: "Backtests can be tuned to historical noise and fail when conditions change."
      }
    ],
    sources: [{ label: "FINRA Investing Basics", href: "https://www.finra.org/investors/investing/investing-basics" }]
  }
];

export const tracks = [
  {
    level: "beginner" as const,
    title: "Foundations",
    description: "The core language of markets, products, orders, diversification, and risk.",
    icon: Landmark
  },
  {
    level: "intermediate" as const,
    title: "Analysis",
    description: "Financial statements, filings, insider transactions, margin, and practical research.",
    icon: FileSearch
  },
  {
    level: "advanced" as const,
    title: "Strategy",
    description: "Crypto risk, options concepts, portfolio thinking, and disciplined strategy evaluation.",
    icon: CandlestickChart
  }
];

export const dashboardWidgets = [
  { title: "Stock Watch", subtitle: "Quotes and daily changes", icon: LineChart },
  { title: "Crypto Pulse", subtitle: "Major assets and volatility", icon: WalletCards },
  { title: "SEC Radar", subtitle: "Filings and insider forms", icon: Building2 },
  { title: "Risk Desk", subtitle: "Guardrails and warnings", icon: ShieldAlert }
];

export function getLesson(id: string) {
  return lessons.find((lesson) => lesson.id === id);
}

export function canAccessLesson(lesson: Lesson, tier: Tier) {
  return lesson.tier === "free" || tier === "pro";
}

export function getNextLesson(currentId: string) {
  const currentIndex = lessons.findIndex((lesson) => lesson.id === currentId);
  return currentIndex >= 0 ? lessons[currentIndex + 1] : undefined;
}
