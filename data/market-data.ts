import type { MarketPoint, MarketSymbol } from "@/types";

export const marketPoints: MarketPoint[] = [
  { x: 0, y: 150 }, { x: 35, y: 142 }, { x: 68, y: 158 }, { x: 104, y: 116 },
  { x: 140, y: 124 }, { x: 176, y: 82 }, { x: 210, y: 94 }, { x: 246, y: 56 },
  { x: 280, y: 72 }, { x: 316, y: 34 }, { x: 352, y: 46 }, { x: 390, y: 18 },
  { x: 430, y: 48 }, { x: 470, y: 24 }, { x: 510, y: 38 }, { x: 550, y: 12 },
];

export const marketSymbols: MarketSymbol[] = [
  { symbol: "STRN", name: "STRATTON INDEX", price: "184.72", change: "+12.48%", direction: "up" },
  { symbol: "OAK", name: "OAKMONT CAP", price: "91.04", change: "+07.16%", direction: "up" },
  { symbol: "BLFR", name: "BELFORT LTD", price: "244.18", change: "+21.03%", direction: "up" },
  { symbol: "DNNY", name: "DONNIE GROUP", price: "66.06", change: "-03.22%", direction: "down" },
  { symbol: "YCHT", name: "NAOMI MARINE", price: "410.88", change: "+09.81%", direction: "up" },
];

export const transactions = [
  ["09:41:18", "BUY", "STRN", "4,800", "$886,656"],
  ["09:41:14", "SELL", "DNNY", "1,250", "$82,575"],
  ["09:41:09", "BUY", "BLFR", "900", "$219,762"],
  ["09:41:02", "BUY", "OAK", "7,100", "$646,384"],
  ["09:40:58", "BUY", "YCHT", "320", "$131,481"],
] as const;
