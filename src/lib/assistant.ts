/**
 * Kasana Real Estate chat assistant — rule-based, client-side, no API key,
 * no cost (same approach as the Capital site assistant).
 *
 * Answers ONLY from this site's own data: DHA Gujranwala sector price
 * ranges (shared pricing sheet when the layout passes them in, code
 * fallback otherwise), services and contact details. It never invents a
 * price or a listing. Anything it cannot answer hands over to WhatsApp /
 * call +92 302 9293099.
 */

import { agency, sectors as codeSectors, services, formatPrice, type Sector } from "@/data/site";

export const QUICK_QUESTIONS = [
  "Price of 5 Marla in Sector A?",
  "Which sector is cheapest for 5 Marla?",
  "I have 50 lakh budget — what can I buy?",
  "How do I buy a plot in DHA?",
];

const DISCLAIMER = ` (Indicative prices — confirm the live rate with us before paying anything.)`;
const HANDOVER = `\n\nFor the live rate and available options, WhatsApp or call us at ${agency.phoneDisplay} — tell us your budget, sector and size and we will reply with real options.`;

function parseSize(q: string): string | null {
  const m = q.match(/(\d+)\s*(marla|kanal)/);
  if (!m) return null;
  return `${m[1]} ${m[2] === "marla" ? "Marla" : "Kanal"}`;
}

const SECTOR_ALIASES: [RegExp, string][] = [
  [/\bcz\s*-?\s*1\b/, "Commercial Zone 1"],
  [/\bcz\s*-?\s*2\b/, "Commercial Zone 2"],
  [/\bcz\s*-?\s*3\b/, "Commercial Zone 3"],
  [/commercial zone 1/, "Commercial Zone 1"],
  [/commercial zone 2/, "Commercial Zone 2"],
  [/commercial zone 3/, "Commercial Zone 3"],
  [/executive block/, "Executive Block"],
  [/sector\s+([a-z])\b/, ""],
];

function parseSector(q: string): string | null {
  for (const [re, name] of SECTOR_ALIASES) {
    const m = q.match(re);
    if (!m) continue;
    if (name) return name;
    return `Sector ${m[1].toUpperCase()}`;
  }
  return null;
}

/** "5 Marla PKR 45–55 lakh" — the range for one size inside a sector's priceNote. */
function rangeForSector(sector: Sector, size: string): string | null {
  const part = sector.priceNote
    .split("·")
    .map((x) => x.trim())
    .find((x) => x.toLowerCase().startsWith(size.toLowerCase()));
  return part ?? null;
}

function sizeAcrossSectors(sectors: Sector[], size: string): string[] {
  const lines: string[] = [];
  for (const s of sectors) {
    const r = rangeForSector(s, size);
    if (r) lines.push(`• ${s.sector} — ${r}`);
  }
  return lines;
}

/** Lowest starting price (lakh) in a range part like "5 Marla PKR 45–55 lakh". */
function rangeMinLakh(part: string): number | null {
  const m = part.match(/PKR\s+([\d.]+)(?:\s*–\s*[\d.]+)?\s*(lakh|crore)/);
  if (!m) return null;
  return Number(m[1]) * (m[2] === "crore" ? 100 : 1);
}

function cheapestForSize(sectors: Sector[], size: string): string | null {
  let best: { n: number; line: string } | null = null;
  for (const s of sectors) {
    const r = rangeForSector(s, size);
    if (!r) continue;
    const n = rangeMinLakh(r);
    if (n === null) continue;
    if (!best || n < best.n) best = { n, line: `${s.sector} — ${r}` };
  }
  return best?.line ?? null;
}

/** Budget in lakh from "50 lakh" / "1 crore" / "1.5 crore". */
function parseBudgetLakh(q: string): number | null {
  const crore = q.match(/([\d.]+)\s*(crore|cr)\b/);
  if (crore) return Number(crore[1]) * 100;
  const lakh = q.match(/([\d.]+)\s*(lakh|lac)\b/);
  if (lakh) return Number(lakh[1]);
  return null;
}

export function answerQuestion(raw: string, sectors: Sector[] = codeSectors): string {
  const q = raw.toLowerCase().trim();
  if (!q) return "Ask me a DHA sector price (for example \"5 Marla in Sector A\"), your budget, or how buying a plot works — or tap a quick question below.";

  if (/^(hi|hello|salam|assalam|hey|aoa)\b/.test(q)) {
    return `Assalam o Alaikum! I'm the Kasana Real Estate assistant. I can help with DHA Gujranwala sector prices, plot sizes and buying guidance. What are you looking for — a plot to live on, or an investment? Tell me your budget and I will suggest options.`;
  }

  // Contact / WhatsApp / call / email
  if (q.includes("whatsapp") || q.includes("phone") || q.includes("number") || q.includes("call") || q.includes("contact") || q.includes("email")) {
    return `You can reach Kasana Real Estate here:\n• Call / WhatsApp: ${agency.phoneDisplay}\n• Email: ${agency.email}\n• YouTube: ${agency.youtubeChannelUrl}\n\nMessage us your budget, sector and size on WhatsApp and we will reply with the live rate and available options.`;
  }

  // Videos / YouTube
  if (q.includes("video") || q.includes("youtube") || q.includes("channel")) {
    return `Our latest DHA Gujranwala videos are in the Videos section at the end of the home page, and on our YouTube channel: ${agency.youtubeChannelUrl}`;
  }

  // Map / location
  if (q.includes("map") || q.includes("location") || q.includes("where is dha") || q.includes("address")) {
    return `DHA Gujranwala is a master-planned community on Main GT Road, Gujranwala. You can explore every sector on the interactive map on our home page (Map section) — tap a marker to see that sector's sizes and indicative prices. For a specific plot location, WhatsApp us at ${agency.phoneDisplay}.`;
  }

  // Budget-based suggestion
  const budget = parseBudgetLakh(q);
  if (budget && (q.includes("budget") || q.includes("buy") || q.includes("what can") || q.includes("suggest") || q.includes("option") || q.includes("plot"))) {
    const fits: string[] = [];
    for (const s of sectors) {
      for (const size of ["5 Marla", "8 Marla", "10 Marla", "1 Kanal", "2 Kanal", "4 Marla"]) {
        const r = rangeForSector(s, size);
        if (!r) continue;
        const min = rangeMinLakh(r);
        if (min !== null && min <= budget) fits.push(`• ${s.sector} — ${r}`);
      }
    }
    if (fits.length > 0) {
      return `With a budget of about ${formatPrice(budget)}, these DHA Gujranwala options can fit (indicative ranges):\n${fits.slice(0, 10).join("\n")}${DISCLAIMER}${HANDOVER}`;
    }
    return `A budget of ${formatPrice(budget)} is below our current DHA Gujranwala ranges — the cheapest entry is ${cheapestForSize(sectors, "5 Marla") ?? "5 Marla in Sector K"}.${HANDOVER}`;
  }

  // Cheapest
  if (q.includes("cheapest") || q.includes("lowest") || q.includes("low budget") || q.includes("affordable")) {
    const size = parseSize(q) ?? "5 Marla";
    const best = cheapestForSize(sectors, size);
    return best
      ? `The cheapest ${size} entry in DHA Gujranwala is ${best}.${DISCLAIMER}\n\nAll sector rates: /dha-sectors${HANDOVER}`
      : `I don't have a ${size} range listed right now.${HANDOVER}`;
  }

  // Sector + size price
  const wantSize = parseSize(q);
  const wantSector = parseSector(q);
  if (wantSector && wantSize) {
    const rows = sectors.filter((x) => x.sector === wantSector || x.sector.startsWith(`${wantSector} `));
    if (rows.length === 0) {
      return `I don't recognise that sector — we cover Sectors A to Q, Executive Block and Commercial Zones 1–3 in DHA Gujranwala. Try for example "10 Marla in Sector C".${HANDOVER}`;
    }
    const lines = rows
      .map((row) => {
        const range = rangeForSector(row, wantSize);
        return range ? `• ${row.sector} — ${range}` : null;
      })
      .filter((x): x is string => x !== null);
    if (lines.length > 0) {
      return `${wantSize} in ${wantSector} (indicative):\n${lines.join("\n")}${DISCLAIMER}\n\nFull rates: /dha-sectors${HANDOVER}`;
    }
    return `We don't have a ${wantSize} rate listed for ${wantSector} right now — sizes there are ${rows.map((r) => r.sizes).join(" / ")}.${HANDOVER}`;
  }
  if (wantSize && !wantSector) {
    const lines = sizeAcrossSectors(sectors, wantSize);
    if (lines.length > 0) {
      return `${wantSize} plots in DHA Gujranwala (indicative):\n${lines.join("\n")}${DISCLAIMER}\n\nFull rates: /dha-sectors${HANDOVER}`;
    }
    return `We don't have a ${wantSize} range in our DHA rate list right now.${HANDOVER}`;
  }
  if (wantSector && !wantSize) {
    const rows = sectors.filter((x) => x.sector === wantSector || x.sector.startsWith(`${wantSector} `));
    if (rows.length > 0) {
      return `${rows.map((r) => `${r.sector} — ${r.sizes}: ${r.priceNote}`).join("\n")}${DISCLAIMER}\n\nFull rates: /dha-sectors${HANDOVER}`;
    }
  }

  // All sectors list
  if (q.includes("sector") || q.includes("rate") || q.includes("price list") || q.includes("all prices")) {
    return `DHA Gujranwala sector ranges (indicative):\n${sectors.map((s) => `• ${s.sector} — ${s.sizes}: ${s.priceNote}`).join("\n")}${DISCLAIMER}\n\nFull page: /dha-sectors`;
  }

  // Plots for sale
  if (q.includes("for sale") || q.includes("available") || q.includes("listing")) {
    return `You can see plots on our Plots for Sale page (/plots-for-sale). For the full current list in your budget and sector, WhatsApp us at ${agency.phoneDisplay} — availability changes fast, so we confirm live options there.`;
  }

  // Buying guidance
  if (q.includes("how") && (q.includes("buy") || q.includes("purchase"))) {
    return `Buying a plot in DHA Gujranwala, step by step:\n1. Fix your budget, size and preferred sector.\n2. Shortlist located plots and compare the sector range — final rate depends on block, road width and position (corner / facing park).\n3. Verify the plot number, possession status, development charges and any outstanding dues with DHA before paying.\n4. Agree the deal, then complete transfer through DHA's transfer process with both parties present.\n\nWe guide you through each step in simple words.${HANDOVER}`;
  }
  if (q.includes("possession") || q.includes("dues") || q.includes("development charge") || q.includes("transfer")) {
    return `Possession, development charges, dues and transfer are the four things to verify before paying for any DHA plot — they differ by sector and block. Tell us the sector and plot you are considering and we will explain its exact status.${HANDOVER}`;
  }
  if (q.includes("file")) {
    return `A file is NOT a located plot — it is a claim that is allocated a plot later, so its value and timing carry more risk. Always verify allocation status and dues before paying. If you tell us your budget, we can compare file vs located plot options honestly.${HANDOVER}`;
  }
  if (q.includes("sell")) {
    return `We can sell your DHA Gujranwala plot: we price it against the live sector range, market it to serious buyers and handle enquiries. Send us the sector, size and plot number on WhatsApp at ${agency.phoneDisplay} and we will give you a realistic asking range.`;
  }
  if (q.includes("invest")) {
    return `For investment, buyers usually compare entry price, possession status and location. Cheapest located entry right now: ${cheapestForSize(sectors, "5 Marla") ?? "5 Marla in Sector K"}. Premium 1–2 Kanal options sit in Executive Block and Sector D.${DISCLAIMER}\n\nTell me your budget and timeline (short or long term) and I will narrow it down — or WhatsApp ${agency.phoneDisplay}.`;
  }

  // Services
  if (q.includes("service") || q.includes("what do you do") || q.includes("help")) {
    return `Kasana Real Estate helps with:\n${services.map((s) => `• ${s.title}: ${s.text}`).join("\n")}${HANDOVER}`;
  }

  // DHA intro
  if (q.includes("dha")) {
    return `DHA Gujranwala is a master-planned community on Main GT Road — residential sectors A to Q, an Executive Block, Rachna Villas and commercial zones. Cheapest located entry: ${cheapestForSize(sectors, "5 Marla") ?? "5 Marla in Sector K"}.${DISCLAIMER}\n\nSector rates: /dha-sectors · Map and videos are on the home page.${HANDOVER}`;
  }

  // Fallback — honest handover, no invention
  return `I don't have an answer for that in my data, so I won't guess. I can answer DHA Gujranwala sector prices (for example "5 Marla in Sector A"), budget options, and buying guidance.${HANDOVER}`;
}
