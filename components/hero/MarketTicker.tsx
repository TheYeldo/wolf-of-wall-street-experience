const tickerItems = [
  ["STRN", "184.72", "+12.48%"],
  ["OAK", "91.04", "+07.16%"],
  ["BLFR", "244.18", "+21.03%"],
  ["DNNY", "66.06", "-03.22%"],
  ["YCHT", "410.88", "+09.81%"],
] as const;

export function MarketTicker({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className={`market-ticker${inverted ? " market-ticker--inverted" : ""}`} role="region" aria-label="Decorative fictional market ticker">
      <div className="market-ticker__track">
        {[...tickerItems, ...tickerItems].map(([symbol, price, change], index) => (
          <span className="market-ticker__item" key={`${symbol}-${index}`}>
            <b>{symbol}</b>
            <span>{price}</span>
            <em className={change.startsWith("-") ? "negative" : "positive"}>{change}</em>
          </span>
        ))}
      </div>
    </div>
  );
}
