import { sectors as fallback, type Sector } from "@/data/site";

/**
 * DHA sector ranges: shared Google Sheet first (same sheet Capital/BAAB read),
 * code fallback on any failure. Re-checked hourly. No dates are shown.
 * Sheet columns: sector | block | size | price_min_lakh | price_max_lakh | status | last_checked
 */
const DEFAULT_CSV =
  "https://docs.google.com/spreadsheets/d/1UNGhN2PTgzCJayK6jAZtzALcGop-pIfgC1jM74dxXAg/gviz/tq?tqx=out:csv&sheet=DHA%20Prices";

function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = []; let field = ""; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((v) => v.trim() !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); if (row.some((v) => v.trim() !== "")) rows.push(row); }
  return rows;
}

const crore = (n: number) => `PKR ${(n / 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, ".$1")} crore`;
function range(min: number, max: number) {
  if (max < 100) return `PKR ${min}–${max} lakh`;
  if (min >= 100) return `${crore(min)}–${crore(max).replace("PKR ", "")}`;
  return `PKR ${min} lakh–${crore(max)}`;
}

export async function getSectors(): Promise<Sector[]> {
  const url = process.env.NEXT_PUBLIC_DHA_PRICES_CSV_URL || DEFAULT_CSV;
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return fallback;
    const rows = parseCsv(await res.text());
    if (rows.length < 2) return fallback;
    const header = rows[0].map((h) => h.trim().toLowerCase());
    const iSector = header.indexOf("sector"), iSize = header.indexOf("size");
    const iMin = header.indexOf("price_min_lakh"), iMax = header.indexOf("price_max_lakh");
    if ([iSector, iSize, iMin, iMax].some((i) => i < 0)) return fallback;
    const notes = new Map(fallback.map((s) => [s.sector, s.note]));
    const map = new Map<string, { sizes: string[]; notes: string[] }>();
    for (const r of rows.slice(1)) {
      const sector = (r[iSector] ?? "").trim(), size = (r[iSize] ?? "").trim();
      const min = Number(r[iMin]), max = Number(r[iMax]);
      if (!sector || !size || sector.toLowerCase() === "guide") continue;
      if (!map.has(sector)) map.set(sector, { sizes: [], notes: [] });
      const e = map.get(sector)!;
      if (!e.sizes.includes(size)) e.sizes.push(size);
      if (Number.isFinite(min) && Number.isFinite(max) && min > 0)
        e.notes.push(`${size} ${range(min, max)}`);
    }
    if (map.size < 8) return fallback;
    return Array.from(map.entries()).map(([sector, e]) => ({
      sector,
      sizes: e.sizes.join(", "),
      priceNote: e.notes.length ? e.notes.join(" · ") : "Ask us for the live rate",
      note: notes.get(sector) ?? "Residential sector on the DHA master plan.",
    }));
  } catch {
    return fallback;
  }
}
