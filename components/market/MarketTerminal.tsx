"use client";

import { ArrowDownRight, ArrowUpRight, CircleDollarSign, LockKeyhole } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedChart } from "@/components/market/AnimatedChart";
import { MarketTicker } from "@/components/hero/MarketTicker";
import { marketSymbols, transactions } from "@/data/market-data";
import { SectionLabel } from "@/components/ui/SectionLabel";

const candles = [54, 82, 42, 96, 72, 118, 64, 132, 105, 146, 92, 156, 120, 164];

export function MarketTerminal() {
  return (
    <section className="terminal-section" aria-labelledby="terminal-title">
      <div className="shell">
        <div className="terminal-section__heading">
          <SectionLabel chapter="005">SIMULATED MARKET</SectionLabel>
          <h2 id="terminal-title">THE STRATTON<br /><em>TERMINAL.</em></h2>
          <div className="terminal-section__status"><i aria-hidden="true" /> MARKET OPEN <span>09:41:22 EST</span></div>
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
            <div className="terminal__secure"><LockKeyhole size={13} aria-hidden="true" /> DECORATIVE FEED / SECURE</div>
          </header>
          <div className="terminal__body">
            <aside className="terminal__watchlist" aria-label="Fictional symbol watchlist">
              <p>SYMBOL WATCH</p>
              {marketSymbols.map((item) => (
                <div key={item.symbol}>
                  <span><b>{item.symbol}</b><small>{item.name}</small></span>
                  <span><strong>{item.price}</strong><em className={item.direction === "up" ? "positive" : "negative"}>{item.change}</em></span>
                </div>
              ))}
            </aside>
            <div className="terminal__chart-area">
              <div className="terminal__quote">
                <span>STRN · STRATTON INDEX</span>
                <strong>$184.72</strong>
                <em>+12.48% <ArrowUpRight size={15} aria-hidden="true" /></em>
              </div>
              <AnimatedChart />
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
            <aside className="terminal__ticket" aria-label="Decorative order ticket">
              <p>ORDER TICKET</p>
              <div className="ticket-tabs"><button type="button" disabled>BUY</button><button type="button" disabled>SELL</button></div>
              <label>SYMBOL<span>STRN</span></label>
              <label>QUANTITY<span>4,800</span></label>
              <label>LIMIT PRICE<span>$184.72</span></label>
              <button type="button" className="ticket-submit" disabled>DECORATIVE ORDER</button>
              <small>NO TRANSACTION WILL BE PLACED</small>
            </aside>
          </div>
          <div className="terminal__feed">
            <p>TRANSACTION FEED</p>
            {transactions.map(([time, side, symbol, quantity, total]) => (
              <div key={`${time}-${symbol}`}>
                <span>{time}</span>
                <b className={side === "BUY" ? "positive" : "negative"}>{side === "BUY" ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{side}</b>
                <strong>{symbol}</strong>
                <span>{quantity} SH</span>
                <em>{total}</em>
              </div>
            ))}
          </div>
          <MarketTicker />
        </motion.div>
        <p className="terminal-disclaimer">Decorative fictional market data. Not financial advice.</p>
      </div>
    </section>
  );
}
