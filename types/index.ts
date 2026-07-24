export interface TimelineChapter {
  id: string;
  number: string;
  stage: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  position?: string;
  market: string;
}

export interface Character {
  number: string;
  name: string;
  actor: string;
  description: string;
  image: string;
  alt: string;
  position?: string;
}

export interface GalleryItem {
  number: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  position?: string;
}

export interface Statistic {
  value: number;
  suffix: string;
  label: string;
  change: string;
  direction: "up" | "down";
}

export interface MarketPoint {
  x: number;
  y: number;
}

export interface MarketSymbol {
  symbol: string;
  name: string;
  price: string;
  change: string;
  direction: "up" | "down";
}
