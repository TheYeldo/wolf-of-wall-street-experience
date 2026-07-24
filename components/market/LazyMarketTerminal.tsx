"use client";

import dynamic from "next/dynamic";

const MarketTerminal = dynamic(
  () => import("@/components/market/MarketTerminal").then((module) => module.MarketTerminal),
  { loading: () => <div className="terminal-loading" role="status" aria-label="Loading fictional market terminal" /> },
);

export function LazyMarketTerminal() {
  return <MarketTerminal />;
}
