import type { Metadata } from "next";
import Link from "next/link";
import { agency, services, waLink } from "@/data/site";
import CeoAbout from "@/components/CeoAbout";
import { SectionTitle } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Junaid Ashiq Kasana, CEO | Kasana Real Estate, DHA Gujranwala",
  description:
    "Meet Junaid Ashiq Kasana, CEO of Kasana Real Estate, DHA Gujranwala — 10 years of real estate business experience, leadership coach and motivational speaker. Honest guidance for buying and selling DHA Gujranwala plots. Call or WhatsApp +92 302 9293099.",
  openGraph: {
    title: "About Junaid Ashiq Kasana, CEO | Kasana Real Estate, DHA Gujranwala",
    description:
      "Junaid Ashiq Kasana, CEO of Kasana Real Estate — 10 years of real estate experience, leadership coaching and motivational speaking. Honest guidance for DHA Gujranwala plots.",
    type: "website",
    images: ["/ceo.jpg"],
  },
};

export default function AboutPage() {
  return (
    <>
      <CeoAbout detailed />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionTitle
          kicker="WHO WE ARE"
          title="Kasana Real Estate, DHA Gujranwala"
          text="Kasana Real Estate serves buyers, sellers and investors in DHA Gujranwala — residential and commercial plots across all sectors, with clear sector rates and guidance at every step."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            ["Honest Advice First", "We explain sector rates, possession, development charges and dues in simple words before you pay anything — guidance, not pressure."],
            ["Every Budget", "From 5 Marla entry plots to premium Kanal and commercial options, we help you compare located choices in your budget."],
            ["With You Till Transfer", "Shortlisting, site visits, paperwork and transfer — our team stays with you through the complete process."],
          ].map(([t, d]) => (
            <article key={t} className="rounded-2xl border-t-4 border-gold-500 bg-white p-6 shadow-card">
              <h3 className="text-lg font-extrabold text-ink">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-gold-500/20 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <SectionTitle kicker="WHAT WE DO" title="Services for Buyers & Sellers" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <article key={s.title} className="rounded-2xl border border-gold-500/20 bg-cream p-6">
                <p className="text-2xl font-extrabold text-gold-500">0{i + 1}</p>
                <h3 className="mt-2 font-extrabold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center">
          <h2 className="text-3xl font-extrabold">Talk to Kasana Real Estate</h2>
          <p className="mx-auto mt-3 max-w-xl text-neutral-300">
            Tell us your budget and preferred sector in DHA Gujranwala — we reply
            with real options and clear guidance.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={agency.phoneHref} className="rounded-full bg-gold-500 px-6 py-3 font-extrabold text-ink transition hover:bg-gold-400">
              Call {agency.phoneDisplay}
            </a>
            <a
              href={waLink("Assalam o Alaikum, I want information about DHA Gujranwala plots.")}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gold-500 px-6 py-3 font-bold text-gold-300 transition hover:bg-gold-500 hover:text-ink"
            >
              WhatsApp Us
            </a>
            <Link href="/plots-for-sale" className="rounded-full border border-white/25 px-6 py-3 font-bold text-white transition hover:border-gold-500 hover:text-gold-300">
              View Plots for Sale
            </Link>
          </div>
          <p className="mt-6 text-sm text-neutral-400">
            Email:{" "}
            <a href={`mailto:${agency.email}`} className="font-semibold text-gold-300">
              {agency.email}
            </a>{" "}
            · YouTube:{" "}
            <a href={agency.youtubeChannelUrl} target="_blank" rel="noreferrer" className="font-semibold text-gold-300">
              @Kasanarealestate-i9l
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
