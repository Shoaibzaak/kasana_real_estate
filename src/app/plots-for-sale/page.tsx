import type { Metadata } from "next";
import { agency, plots, waLink } from "@/data/site";
import { PlotCard } from "@/components/ui";

export const metadata: Metadata = {
  title: "Plots for Sale in DHA Gujranwala | Kasana Real Estate",
  description: "5 Marla, 10 Marla and 1 Kanal plots for sale in DHA Gujranwala with Kasana Real Estate. WhatsApp +92 302 9293099 for the current list.",
};

export default function PlotsForSale() {
  return (
    <>
      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16 text-center">
          <p className="text-gold-300 font-bold tracking-[0.3em] text-xs">PLOTS FOR SALE</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold">Plots for Sale in DHA Gujranwala</h1>
          <p className="mt-3 text-neutral-300 max-w-2xl mx-auto">
            5 Marla, 10 Marla and 1 Kanal options across DHA sectors. Tap WhatsApp on any
            plot and we will share full details, location and the live rate.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plots.map((p) => <PlotCard key={p.id} plot={p} />)}
        </div>
        <div className="mt-12 rounded-2xl bg-ink text-white p-7 text-center">
          <h2 className="text-2xl font-extrabold">Don&apos;t see your budget or sector?</h2>
          <p className="mt-2 text-neutral-300">New options come in daily. Tell us what you need and we will find it.</p>
          <a href={waLink("Assalam o Alaikum, I am looking for a plot in DHA Gujranwala. My budget is: ")}
            target="_blank" rel="noreferrer"
            className="mt-5 inline-block rounded-full bg-gold-500 text-ink font-extrabold px-7 py-3 hover:bg-gold-400 transition">
            WhatsApp {agency.phoneDisplay}
          </a>
        </div>
        <p className="mt-6 text-center text-xs text-neutral-500">
          Prices are indicative asking prices. Confirm availability and the live rate before paying anything.
        </p>
      </section>
    </>
  );
}
