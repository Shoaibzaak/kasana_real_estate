import type { Metadata } from "next";
import { waLink } from "@/data/site";
import { getSectors } from "@/lib/prices";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "DHA Gujranwala Sectors & Price Ranges | Kasana Real Estate",
  description: "Sector-wise indicative price ranges for DHA Gujranwala — Sectors A to Q, Executive Block and Commercial Zones — by Kasana Real Estate.",
};

export default async function DhaSectors() {
  const sectors = await getSectors();
  return (
    <>
      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16 text-center">
          <p className="text-gold-300 font-bold tracking-[0.3em] text-xs">DHA GUJRANWALA</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold">Sectors &amp; Price Ranges</h1>
          <p className="mt-3 text-neutral-300 max-w-2xl mx-auto">
            Indicative asking ranges for every sector and zone. The exact rate depends on
            block, road width, corner or park-facing position and dues — ask us for the live rate.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        {/* Mobile: stacked cards, WhatsApp visible, no sideways scrolling */}
        <div className="grid gap-4 sm:grid-cols-2 md:hidden">
          {sectors.map((s) => (
            <article key={s.sector} className="rounded-2xl bg-white shadow-card p-5 border border-gold-500/20">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-extrabold text-ink">{s.sector}</h2>
                <span className="rounded-full bg-gold-100 text-gold-700 text-xs font-bold px-2.5 py-1 whitespace-nowrap">{s.sizes}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-neutral-700 leading-relaxed">{s.priceNote}</p>
              <p className="mt-1 text-sm text-neutral-500">{s.note}</p>
              <a href={waLink(`Assalam o Alaikum, please share the live rate and available plots in ${s.sector}, DHA Gujranwala.`)}
                target="_blank" rel="noreferrer"
                className="mt-4 block text-center rounded-xl bg-[#25d366] text-white font-bold py-2.5">
                Ask Rate on WhatsApp
              </a>
            </article>
          ))}
        </div>

        {/* Desktop: table */}
        <div className="hidden md:block overflow-hidden rounded-2xl bg-white shadow-card border border-gold-500/20">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-ink text-gold-300">
                <th className="px-5 py-4 font-bold">Sector / Zone</th>
                <th className="px-5 py-4 font-bold">Sizes</th>
                <th className="px-5 py-4 font-bold">Indicative Price Range</th>
                <th className="px-5 py-4 font-bold">Note</th>
                <th className="px-5 py-4 font-bold">Enquire</th>
              </tr>
            </thead>
            <tbody>
              {sectors.map((s, i) => (
                <tr key={s.sector} className={i % 2 ? "bg-cream" : "bg-white"}>
                  <td className="px-5 py-4 font-extrabold text-ink whitespace-nowrap">{s.sector}</td>
                  <td className="px-5 py-4 whitespace-nowrap">{s.sizes}</td>
                  <td className="px-5 py-4 font-semibold text-neutral-700">{s.priceNote}</td>
                  <td className="px-5 py-4 text-neutral-500">{s.note}</td>
                  <td className="px-5 py-4">
                    <a href={waLink(`Assalam o Alaikum, please share the live rate and available plots in ${s.sector}, DHA Gujranwala.`)}
                      target="_blank" rel="noreferrer"
                      className="inline-block rounded-full bg-[#25d366] text-white font-bold px-4 py-2 whitespace-nowrap hover:brightness-95">
                      WhatsApp
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-center text-xs text-neutral-500">
          Indicative prices only — not official DHA rates. Confirm the live rate with Kasana Real Estate before paying anything.
        </p>
      </section>
    </>
  );
}
