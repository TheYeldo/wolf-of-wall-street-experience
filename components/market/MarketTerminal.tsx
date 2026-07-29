"use client";

import { ArrowDownRight, ArrowUpRight, CircleDollarSign, LockKeyhole } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedChart } from "@/components/market/AnimatedChart";
import { MarketTicker } from "@/components/hero/MarketTicker";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Dictionary } from "@/lib/i18n";

const candles = [54, 82, 42, 96, 72, 118, 64, 132, 105, 146, 92, 156, 120, 164];

export function MarketTerminal({ copy, ticker }: { copy: Dictionary["terminal"]; ticker: Dictionary["marketTicker"] }) {
  return (
    <section className="terminal-section" aria-labelledby="terminal-title">
      <div className="shell">
        <div className="terminal-section__heading">
          <SectionLabel chapter="005">{copy.label}</SectionLabel>
          <h2 id="terminal-title">{copy.title}<br /><em>{copy.titleEmphasis}</em></h2>
          <div className="terminal-section__status"><i aria-hidden="true" /> {copy.marketOpen} <span>09:41:22 EST</span></div>
        </div>

        <motion.div
          className="terminal"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
        >
          <header className="terminal__topbar">
            <div className="terminal__brand"><CircleDollarSign size={17} aria-hidden="true" /> STRATTON/OS <span>v.8.7.3</span></div>
            <div className="terminal__secure"><LockKeyhole size={13} aria-hidden="true" /> {copy.secure}</div>
          </header>
          <div className="terminal__body">
            <aside className="terminal__watchlist" aria-label={copy.watchlistLabel}>
              <p>{copy.symbolWatch}</p>
              {copy.symbols.map((item) => (
                <div key={item.symbol}>
                  <span><b>{item.symbol}</b><small>{item.name}</small></span>
                  <span><strong>{item.price}</strong><em className={item.direction === "up" ? "positive" : "negative"}>{item.change}</em></span>
                </div>
              ))}
            </aside>
            <div className="terminal__chart-area">
              <div className="terminal__quote">
                <span>STRN · {copy.indexName}</span>
                <strong>$184.72</strong>
                <em>+12.48% <ArrowUpRight size={15} aria-hidden="true" /></em>
              </div>
              <AnimatedChart ariaLabel={copy.chartLabel} />
              <div className="terminal__chart-labels" aria-hidden="true"><span>09:30</span><span>09:34</span><span>09:38</span><span>09:41</span></div>
              <div className="candles" aria-hidden="true">
                {candles.map((height, index) => (
                  <i
                    key={`${height}-${index}`}
                    className={index === 3 || index === 8 || index === 11 ? "down" : "up"}
                    style={{ height: `${height / 5}px`, animationDelay: `${index * 0.07}s` }}
                  />
                ))}
              </div>
            </div>
            <aside className="terminal__ticket" aria-label={copy.orderTicketLabel}>
              <p>{copy.orderTicket}</p>
              <div className="ticket-tabs"><button type="button" disabled>{copy.buy}</button><button type="button" disabled>{copy.sell}</button></div>
              <label>{copy.symbol}<span>STRN</span></label>
              <label>{copy.quantity}<span>4,800</span></label>
              <label>{copy.limitPrice}<span>$184.72</span></label>
              <button type="button" className="ticket-submit" disabled>{copy.decorativeOrder}</button>
              <small>{copy.noTransaction}</small>
            </aside>
          </div>
          <div className="terminal__feed">
            <p>{copy.transactionFeed}</p>
            {copy.transactions.map(([time, side, symbol, quantity, total]) => (
              <div key={`${time}-${symbol}`}>
                <span>{time}</span>
                <b className={side === copy.buy ? "positive" : "negative"}>{side === copy.buy ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{side}</b>
                <strong>{symbol}</strong>
                <span>{quantity} {copy.shares}</span>
                <em>{total}</em>
              </div>
            ))}
          </div>
          <MarketTicker copy={ticker} />
        </motion.div>
        <p className="terminal-disclaimer">{copy.disclaimer}</p>
      </div>
    </section>
  );
}
