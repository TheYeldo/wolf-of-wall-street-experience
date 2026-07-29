"use client";

import dynamic from "next/dynamic";
import type { Dictionary } from "@/lib/i18n";

const MarketTerminal = dynamic(
  () => import("@/components/market/MarketTerminal").then((module) => module.MarketTerminal),
  { loading: () => <div className="terminal-loading" aria-hidden="true" /> },
);

export function LazyMarketTerminal({ copy, ticker }: { copy: Dictionary["terminal"]; ticker: Dictionary["marketTicker"] }) {
  return <MarketTerminal copy={copy} ticker={ticker} />;
}
