import type { Dictionary } from "@/lib/i18n";

export function MarketTicker({ copy, inverted = false }: { copy: Dictionary["marketTicker"]; inverted?: boolean }) {
  return (
    <div className={`market-ticker${inverted ? " market-ticker--inverted" : ""}`} role="region" aria-label={copy.ariaLabel}>
      <div className="market-ticker__track">
        {[...copy.items, ...copy.items].map(([symbol, price, change], index) => (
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
