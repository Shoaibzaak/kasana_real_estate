export const agency = {
  name: "Kasana Real Estate",
  tagline: "DHA Gujranwala plots, guidance and honest advice",
  phoneDisplay: "+92 302 9293099",
  phoneLocal: "0302-9293099",
  phoneHref: "tel:+923029293099",
  whatsapp: "923029293099",
  email: "junaidashiq635@gmail.com",
  youtubeVideoId: "YeONtQ-bWQs",
  youtubeUrl: "https://youtu.be/YeONtQ-bWQs",
  youtubeChannelId: "UCoKproQRiXPwUvr5Z3p7QpA",
  youtubeChannelUrl: "https://www.youtube.com/@Kasanarealestate-i9l",
  area: "DHA Gujranwala",
};

export const waLink = (text: string) =>
  `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(text)}`;

export interface Sector {
  sector: string;
  sizes: string;
  priceNote: string;
  note: string;
}

/** Indicative sector ranges — same shared DHA pricing data as Capital/BAAB.
 *  Live sheet overrides these hourly (see src/lib/prices.ts). */
export const sectors: Sector[] = [
  { sector: "Sector A", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 45–55 lakh · 10 Marla PKR 75–95 lakh", note: "GT Road side, near the Northern Entrance and Rachna Villas." },
  { sector: "Sector B", sizes: "5, 10 Marla, 1 Kanal", priceNote: "5 Marla PKR 40–45 lakh · 10 Marla PKR 70–85 lakh · 1 Kanal PKR 1.05–1.25 crore", note: "GT Road side, near the Southern Entrance." },
  { sector: "Sector C", sizes: "5, 10 Marla", priceNote: "5 Marla PKR 32–55 lakh · 10 Marla PKR 95 lakh–1.05 crore", note: "Residential sector on the DHA master plan." },
  { sector: "Sector D", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 1.25–1.35 crore · 2 Kanal PKR 2.5–3 crore", note: "Larger residential plots." },
  { sector: "Sector E", sizes: "5, 10 Marla, 1 Kanal", priceNote: "5 Marla PKR 30–35 lakh · 10 Marla PKR 65–75 lakh · 1 Kanal PKR 1.05–1.25 crore", note: "Good entry options in 5 and 10 Marla." },
  { sector: "Sector G", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 85 lakh–1.25 crore · 1 Kanal PKR 1.05–1.35 crore", note: "Residential sector on the DHA master plan." },
  { sector: "Sector J", sizes: "10 Marla, 1, 2 Kanal", priceNote: "10 Marla PKR 75–95 lakh · 1 Kanal PKR 1.20–1.35 crore · 2 Kanal PKR 1.5–3 crore", note: "Wide choice of sizes." },
  { sector: "Sector K", sizes: "5, 8 Marla", priceNote: "5 Marla PKR 23–35 lakh · 8 Marla PKR 46–55 lakh", note: "Cheapest entry for a located plot." },
  { sector: "Sector L", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 65–75 lakh · 1 Kanal PKR 95 lakh–2.25 crore", note: "Residential sector on the DHA master plan." },
  { sector: "Sector M", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 72–85 lakh · 2 Kanal PKR 1.75–2.25 crore", note: "Kanal plots at softer rates." },
  { sector: "Sector Q", sizes: "10 Marla, 1 Kanal", priceNote: "10 Marla PKR 35–90 lakh · 1 Kanal PKR 50–55 lakh", note: "Rates vary a lot by block and position." },
  { sector: "Executive Block", sizes: "1, 2 Kanal", priceNote: "1 Kanal PKR 2.5–3 crore · 2 Kanal PKR 4–4.5 crore", note: "Premium block on the GT Road side." },
  { sector: "Commercial Zone 1", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–2.35 crore", note: "Commercial, near Sector A and the Northern Entrance." },
  { sector: "Commercial Zone 2 North", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–3 crore", note: "Commercial on the Main Boulevard side." },
  { sector: "Commercial Zone 2 South", sizes: "4 Marla", priceNote: "4 Marla PKR 2.25–3.5 crore", note: "Commercial on the Main Boulevard side." },
  { sector: "Commercial Zone 3", sizes: "4 Marla", priceNote: "4 Marla PKR 2.35–3.5 crore", note: "Commercial zone plots." },
];

/** Approximate sector centre coordinates (same positions as the gold pins
 *  on the home Leaflet map) — used for the per-sector maps on /dha-sectors.
 *  Markers are approximate; confirm exact plot location before visiting. */
export const sectorCoords: Record<string, { lat: number; lon: number }> = {
  "Sector A": { lat: 32.2945, lon: 74.135 },
  "Sector B": { lat: 32.2745, lon: 74.145 },
  "Sector C": { lat: 32.294, lon: 74.12 },
  "Sector D": { lat: 32.286, lon: 74.128 },
  "Sector E": { lat: 32.282, lon: 74.138 },
  "Sector G": { lat: 32.293, lon: 74.108 },
  "Sector H": { lat: 32.288, lon: 74.118 },
  "Sector J": { lat: 32.284, lon: 74.148 },
  "Sector K": { lat: 32.293, lon: 74.095 },
  "Sector L": { lat: 32.284, lon: 74.098 },
  "Sector M": { lat: 32.273, lon: 74.13 },
  "Sector Q": { lat: 32.273, lon: 74.1 },
  "Executive Block": { lat: 32.283, lon: 74.133 },
  "Commercial Zone 1": { lat: 32.292, lon: 74.14 },
  "Commercial Zone 2 North": { lat: 32.281, lon: 74.1445 },
  "Commercial Zone 2 South": { lat: 32.276, lon: 74.1425 },
  "Commercial Zone 2": { lat: 32.2785, lon: 74.1435 },
  "Commercial Zone 3": { lat: 32.2815, lon: 74.13 },
};

export const DHA_CENTRE = { lat: 32.2856, lon: 74.1229 };

export function coordsForSector(name: string): { lat: number; lon: number } {
  if (sectorCoords[name]) return sectorCoords[name];
  const key = Object.keys(sectorCoords).find(
    (k) => name.startsWith(k) || k.startsWith(name)
  );
  return key ? sectorCoords[key] : DHA_CENTRE;
}

export interface Plot {
  id: string;
  title: string;
  sector: string;
  size: string;
  priceLakh: number;
  feature: string;
  featured?: boolean;
}

/** DUMMY listings for now (owner asked for dummy plots) — replace with real
 *  inventory in this file. Prices sit inside the sector ranges above. */
export const plots: Plot[] = [
  { id: "dummy-a-5", title: "5 Marla Plot — Sector A", sector: "Sector A", size: "5 Marla", priceLakh: 50, feature: "Near park · GT Road side", featured: true },
  { id: "dummy-k-5", title: "5 Marla Plot — Sector K", sector: "Sector K", size: "5 Marla", priceLakh: 28, feature: "Best entry price · Located plot", featured: true },
  { id: "dummy-b-10", title: "10 Marla Plot — Sector B", sector: "Sector B", size: "10 Marla", priceLakh: 78, feature: "Facing park · Wide road", featured: true },
  { id: "dummy-e-5", title: "5 Marla Plot — Sector E", sector: "Sector E", size: "5 Marla", priceLakh: 33, feature: "Corner option available" },
  { id: "dummy-c-10", title: "10 Marla Plot — Sector C", sector: "Sector C", size: "10 Marla", priceLakh: 98, feature: "Near main boulevard" },
  { id: "dummy-j-1k", title: "1 Kanal Plot — Sector J", sector: "Sector J", size: "1 Kanal", priceLakh: 128, feature: "Facing park · Prime location" },
  { id: "dummy-l-10", title: "10 Marla Plot — Sector L", sector: "Sector L", size: "10 Marla", priceLakh: 70, feature: "80 ft road facing" },
  { id: "dummy-m-1k", title: "1 Kanal Plot — Sector M", sector: "Sector M", size: "1 Kanal", priceLakh: 80, feature: "Value kanal option" },
  { id: "dummy-exec-1k", title: "1 Kanal Plot — Executive Block", sector: "Executive Block", size: "1 Kanal", priceLakh: 275, feature: "Premium block · Possession area" },
];

export const formatPrice = (lakh: number) =>
  lakh >= 100
    ? `PKR ${(lakh / 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1")} crore`
    : `PKR ${lakh} lakh`;

export const services = [
  { title: "Buying a Plot", text: "Tell us your budget and preferred sector. We shortlist located plots in DHA Gujranwala and walk you through rates, dues and transfer steps." },
  { title: "Selling Your Plot", text: "We price your plot against the live sector range, market it to serious buyers and handle enquiries on WhatsApp and call." },
  { title: "Sector & Rate Guidance", text: "Confused between sectors? We explain possession, development, road width and future value in simple words — before you pay anything." },
  { title: "Investment Advice", text: "Short-term or long-term, 5 Marla or 1 Kanal — we match the option to your budget and timeline, with no pressure." },
];
