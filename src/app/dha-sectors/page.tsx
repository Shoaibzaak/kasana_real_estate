import type { Metadata } from "next";
import { waLink } from "@/data/site";
import { getSectors } from "@/lib/prices";
import SectorMap from "@/components/SectorMap";
import { WhatsAppIcon } from "@/components/ui";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "DHA Gujranwala Sectors, Maps & Price Ranges | Kasana Real Estate",
  description: "Sector-wise maps and indicative price ranges for DHA Gujranwala — Sectors A to Q, Executive Block and Commercial Zones — by Kasana Real Estate.",
};

/** Split "5 Marla PKR 45–55 lakh · 10 Marla PKR 75–95 lakh" into table rows. */
function priceRows(priceNote: string): { size: string; price: string }[] {
  return priceNote.split("·").map((part) => {
    const t = part.trim();
    const m = t.match(/^(.+?(?:Marla|Kanal))\s+(PKR.+)$/);
    return m ? { size: m[1], price: m[2] } : { size: "—", price: t };
  });
}

export default async function DhaSectors() {
  const sectors = await getSectors();
  return (
    <>
      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16 text-center">
          <p className="text-gold-300 font-bold tracking-[0.3em] text-xs">DHA GUJRANWALA</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold">Sectors, Maps &amp; Price Ranges</h1>
          <p className="mt-3 text-neutral-300 max-w-2xl mx-auto">
            Every sector with its map and indicative asking ranges. The exact rate depends on
            block, road width, corner or park-facing position and dues — ask us for the live rate.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        {/* One block per sector: its map + its prices in a table.
            Mobile: stacked, map full-width, no sideways scrolling. */}
        <div className="grid gap-6 lg:grid-cols-2">
          {sectors.map((s) => (
            <article key={s.sector} className="rounded-2xl bg-white shadow-card border border-gold-500/20 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-xl font-extrabold text-ink">{s.sector}</h2>
                <span className="rounded-full bg-gold-100 text-gold-700 text-xs font-bold px-2.5 py-1 whitespace-nowrap">{s.sizes}</span>
              </div>

              <div className="mt-3">
                <SectorMap sector={s.sector} />
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-gold-500/20">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-ink text-gold-300">
                      <th className="px-3 py-2.5 sm:px-4 font-bold whitespace-nowrap">Plot Size</th>
                      <th className="px-3 py-2.5 sm:px-4 font-bold">Indicative Price Range</th>
                    </tr>
                  </thead>
                  <tbody>
                    {priceRows(s.priceNote).map((r, i) => (
                      <tr key={`${r.size}-${i}`} className={i % 2 ? "bg-cream" : "bg-white"}>
                        <td className="px-3 py-2.5 sm:px-4 font-bold text-ink whitespace-nowrap">{r.size}</td>
                        <td className="px-3 py-2.5 sm:px-4 font-semibold text-neutral-700">{r.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-sm text-neutral-500">{s.note}</p>
              <a href={waLink(`Assalam o Alaikum, please share the live rate and available plots in ${s.sector}, DHA Gujranwala.`)}
                target="_blank" rel="noreferrer"
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#25d366] text-white font-bold py-2.5 hover:brightness-95 transition">
                <WhatsAppIcon className="w-5 h-5" /> Ask Rate on WhatsApp
              </a>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-neutral-500">
          Sector markers on the maps are approximate. Indicative prices only — not official DHA rates.
          Confirm the exact plot location and live rate with Kasana Real Estate before paying anything.
        </p>
      </section>
    </>
  );
}
