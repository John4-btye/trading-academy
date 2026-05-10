import { AlertTriangle, ExternalLink } from "lucide-react";
import type { Filing, MarketQuote } from "@/lib/market-data";
import { formatCurrency, formatPercent } from "@/lib/utils";

export function MarketDashboard({
  stocks,
  crypto,
  filings
}: {
  stocks: MarketQuote[];
  crypto: MarketQuote[];
  filings: Filing[];
}) {
  return (
    <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-md border border-[#dfe4dc] bg-white p-4">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#17624f]">Live dashboard</p>
            <h2 className="text-xl font-semibold">Market watch</h2>
          </div>
          <span className="rounded-md bg-[#eef4ef] px-2 py-1 text-xs font-semibold text-[#17624f]">Education only</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <QuoteTable title="Stocks and ETFs" quotes={stocks} />
          <QuoteTable title="Crypto assets" quotes={crypto} />
        </div>
      </div>
      <div className="rounded-md border border-[#dfe4dc] bg-white p-4">
        <div className="mb-4">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#17624f]">SEC radar</p>
          <h2 className="text-xl font-semibold">Recent public filings</h2>
        </div>
        <div className="space-y-2">
          {filings.map((filing) => (
            <div key={filing.accession} className="rounded-md border border-[#e7ebe4] p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">{filing.company}</p>
                  <p className="text-xs text-[#68746f]">
                    {filing.form} · {filing.filedAt} · {filing.description}
                  </p>
                </div>
                <ExternalLink size={16} className="text-[#68746f]" />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2 rounded-md bg-[#fff8ec] p-3 text-sm text-[#67401f]">
          <AlertTriangle className="mt-0.5 shrink-0" size={16} />
          Filings and quotes are research prompts, not trading signals.
        </div>
      </div>
    </section>
  );
}

function QuoteTable({ title, quotes }: { title: string; quotes: MarketQuote[] }) {
  return (
    <div className="rounded-md border border-[#e7ebe4]">
      <div className="border-b border-[#e7ebe4] px-3 py-2 text-sm font-semibold">{title}</div>
      <div className="divide-y divide-[#eef1eb]">
        {quotes.map((quote) => (
          <div key={quote.symbol} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 px-3 py-3 text-sm">
            <div>
              <p className="font-semibold">{quote.symbol}</p>
              <p className="text-xs text-[#68746f]">{quote.name}</p>
            </div>
            <p className="font-mono text-sm">{formatCurrency(quote.price)}</p>
            <p className={quote.changePercent >= 0 ? "text-[#17624f]" : "text-[#9b2f2f]"}>{formatPercent(quote.changePercent)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
