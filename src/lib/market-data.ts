import { demoCrypto, demoFilings, demoStocks } from "@/lib/demo-data";

export type MarketQuote = {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
};

export type Filing = {
  form: string;
  company: string;
  filedAt: string;
  accession: string;
  description: string;
};

export async function getStockQuotes(symbols = ["SPY", "QQQ", "AAPL", "MSFT"]): Promise<MarketQuote[]> {
  const key = process.env.ALPHA_VANTAGE_API_KEY;

  if (!key) {
    return demoStocks;
  }

  try {
    const quotes = await Promise.all(
      symbols.map(async (symbol) => {
        const response = await fetch(
          `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(symbol)}&apikey=${key}`,
          { next: { revalidate: 300 } }
        );
        const json = await response.json();
        const quote = json["Global Quote"];
        return {
          symbol,
          name: symbol,
          price: Number(quote?.["05. price"] || 0),
          changePercent: Number(String(quote?.["10. change percent"] || "0").replace("%", ""))
        };
      })
    );

    return quotes.every((quote) => quote.price > 0) ? quotes : demoStocks;
  } catch {
    return demoStocks;
  }
}

export async function getCryptoQuotes(): Promise<MarketQuote[]> {
  const key = process.env.ALPHA_VANTAGE_API_KEY;

  if (!key) {
    return demoCrypto;
  }

  const symbols = [
    { symbol: "BTC", name: "Bitcoin" },
    { symbol: "ETH", name: "Ethereum" },
    { symbol: "SOL", name: "Solana" }
  ];

  try {
    const quotes = await Promise.all(
      symbols.map(async (asset) => {
        const response = await fetch(
          `https://www.alphavantage.co/query?function=CURRENCY_EXCHANGE_RATE&from_currency=${asset.symbol}&to_currency=USD&apikey=${key}`,
          { next: { revalidate: 300 } }
        );
        const json = await response.json();
        const rate = json["Realtime Currency Exchange Rate"];

        return {
          symbol: asset.symbol,
          name: asset.name,
          price: Number(rate?.["5. Exchange Rate"] || 0),
          changePercent: 0
        };
      })
    );

    return quotes.every((quote) => quote.price > 0) ? quotes : demoCrypto;
  } catch {
    return demoCrypto;
  }
}

export async function getRecentFilings(): Promise<Filing[]> {
  try {
    const response = await fetch("https://data.sec.gov/submissions/CIK0000320193.json", {
      headers: {
        "User-Agent": "Trading Academy education app contact@example.com",
        Accept: "application/json"
      },
      next: { revalidate: 900 }
    });
    const json = await response.json();
    const recent = json?.filings?.recent;

    if (!recent?.form) {
      return demoFilings;
    }

    return recent.form.slice(0, 6).map((form: string, index: number) => ({
      form,
      company: json.name || "Apple Inc.",
      filedAt: recent.filingDate[index],
      accession: recent.accessionNumber[index],
      description: recent.primaryDocDescription[index] || "SEC filing"
    }));
  } catch {
    return demoFilings;
  }
}
