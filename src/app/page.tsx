import Image from "next/image";
import Link from "next/link";
import { agency, plots, services, waLink } from "@/data/site";
import { getSectors } from "@/lib/prices";
import { getLatestVideos } from "@/lib/youtube";
import DhaLeafletMap from "@/components/DhaLeafletMap";
import { PlotCard, SectionTitle } from "@/components/ui";

export const revalidate = 3600;

export default async function Home() {
  const sectors = await getSectors();
  const videos = await getLatestVideos(6);
  const [latestVideo, ...moreVideos] = videos;
  const featured = plots.filter((p) => p.featured);
  return (
    <>
      {/* HERO */}
      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <p className="text-gold-300 font-bold tracking-[0.3em] text-xs">DHA GUJRANWALA · PLOTS · GUIDANCE</p>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              Your Plot in <span className="text-gold-400">DHA Gujranwala</span>, Without the Confusion
            </h1>
            <p className="mt-4 text-neutral-300 leading-relaxed max-w-xl">
              Kasana Real Estate helps you buy and sell residential and commercial plots in
              DHA Gujranwala — clear sector rates, located options for every budget, and
              honest advice before you pay anything.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/plots-for-sale" className="rounded-full bg-gold-500 text-ink font-extrabold px-6 py-3 hover:bg-gold-400 transition">
                View Plots for Sale
              </Link>
              <a href={waLink("Assalam o Alaikum, I want information about DHA Gujranwala plots.")}
                target="_blank" rel="noreferrer"
                className="rounded-full border border-gold-500 text-gold-300 font-bold px-6 py-3 hover:bg-gold-500 hover:text-ink transition">
                WhatsApp {agency.phoneLocal}
              </a>
            </div>
            <div className="mt-9 grid grid-cols-3 max-w-md gap-4 text-center">
              {[["16", "Sectors & Zones"], ["5 Marla–2 Kanal", "Plot Sizes"], ["24/7", "WhatsApp Reply"]].map(([a, b]) => (
                <div key={b} className="rounded-2xl bg-white/5 border border-gold-500/30 px-2 py-3">
                  <p className="font-extrabold text-gold-300 text-sm sm:text-lg">{a}</p>
                  <p className="text-[11px] sm:text-xs text-neutral-400 mt-1">{b}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="justify-self-center">
            <Image src="/logo.jpg" alt="Kasana Real Estate" width={380} height={380} priority
              className="rounded-full ring-4 ring-gold-500/60 shadow-glow w-64 h-64 sm:w-80 sm:h-80 object-cover" />
          </div>
        </div>
      </section>

      {/* ABOUT DHA */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionTitle kicker="ABOUT DHA GUJRANWALA" title="A Planned Community on GT Road"
          text="DHA Gujranwala is a master-planned housing community on Main GT Road, Gujranwala — residential sectors from A to Q, an Executive Block, Rachna Villas and commercial zones, with wide boulevards, parks and gated security." />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            ["Every Budget", "From 5 Marla entry plots in Sector K to premium 1 and 2 Kanal plots in Executive Block — there is an option for first-time buyers and serious investors."],
            ["Clear Sector Rates", "We show indicative price ranges sector by sector, so you can compare before you visit. Final rate always depends on block, road and position."],
            ["Guidance, Not Pressure", "Possession, development charges, dues and transfer — we explain each step in simple words and let you decide in your own time."],
          ].map(([t, d]) => (
            <article key={t} className="rounded-2xl bg-white shadow-card p-6 border-t-4 border-gold-500">
              <h3 className="font-extrabold text-ink text-lg">{t}</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* SECTORS PREVIEW */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-gold-300 font-bold tracking-[0.3em] text-xs">SECTOR PRICE RANGES</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">DHA Gujranwala Sectors</h2>
            <p className="mt-3 text-neutral-400">Indicative asking ranges. Confirm the live rate with us before paying anything.</p>
            <div className="gold-line w-40 mx-auto mt-5" />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.slice(0, 8).map((s) => (
              <article key={s.sector} className="rounded-2xl bg-white/5 border border-gold-500/25 p-5">
                <h3 className="font-extrabold text-gold-300">{s.sector}</h3>
                <p className="text-xs text-neutral-400 mt-1">{s.sizes}</p>
                <p className="text-sm mt-2 leading-relaxed">{s.priceNote}</p>
              </article>
            ))}
          </div>
          <div className="text-center mt-9">
            <Link href="/dha-sectors" className="inline-block rounded-full bg-gold-500 text-ink font-extrabold px-7 py-3 hover:bg-gold-400 transition">
              See All 16 Sectors &amp; Rates
            </Link>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section id="map" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-14 sm:py-20">
        <SectionTitle kicker="DHA GUJRANWALA MAP" title="Explore DHA Gujranwala on the Map"
          text="Sectors A to Q, Executive Block and the commercial zones — tap any marker to see plot sizes and indicative prices for that sector." />
        <div className="mt-10">
          <DhaLeafletMap sectors={sectors} />
        </div>
      </section>

      {/* FEATURED PLOTS */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionTitle kicker="PLOTS FOR SALE" title="Featured Plots in DHA Gujranwala"
          text="A first look at available options. Message us on WhatsApp for the full current list in your budget." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <PlotCard key={p.id} plot={p} />)}
        </div>
        <div className="text-center mt-9">
          <Link href="/plots-for-sale" className="inline-block rounded-full bg-ink text-gold-300 font-extrabold px-7 py-3 hover:bg-coal transition">
            View All Plots for Sale
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white border-y border-gold-500/20">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <SectionTitle kicker="WHAT WE DO" title="Services for Buyers &amp; Sellers" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <article key={s.title} className="rounded-2xl bg-cream p-6 border border-gold-500/20">
                <p className="text-gold-500 font-extrabold text-2xl">0{i + 1}</p>
                <h3 className="mt-2 font-extrabold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center">
          <h2 className="text-3xl font-extrabold">Looking for a Plot in DHA Gujranwala?</h2>
          <p className="mt-3 text-neutral-300">Tell us your budget and sector — we reply with real options.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={agency.phoneHref} className="rounded-full bg-gold-500 text-ink font-extrabold px-6 py-3 hover:bg-gold-400 transition">
              Call {agency.phoneDisplay}
            </a>
            <Link href="/contact" className="rounded-full border border-gold-500 text-gold-300 font-bold px-6 py-3 hover:bg-gold-500 hover:text-ink transition">
              Contact Page
            </Link>
          </div>
        </div>
      </section>

      {/* VIDEOS — latest from the Kasana YouTube channel, at the END as requested */}
      <section id="videos" className="mx-auto max-w-6xl scroll-mt-32 px-4 py-14 sm:py-20">
        <SectionTitle kicker="WATCH" title="Latest Videos"
          text="Our newest DHA Gujranwala updates from the Kasana Real Estate YouTube channel — this section updates automatically when we upload." />
        <div className="mt-10 mx-auto max-w-3xl">
          <div className="relative w-full overflow-hidden rounded-2xl shadow-card border border-gold-500/30" style={{ aspectRatio: "16 / 9" }}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${latestVideo.id}`}
              title={latestVideo.title}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <h3 className="mt-4 text-center font-extrabold text-ink">{latestVideo.title}</h3>
        </div>
        {moreVideos.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {moreVideos.map((v) => (
              <a key={v.id} href={v.url} target="_blank" rel="noreferrer"
                className="group overflow-hidden rounded-2xl bg-white shadow-card border border-gold-500/20">
                <span className="relative block" style={{ aspectRatio: "16 / 9" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.thumbnail} alt={v.title} loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition group-hover:scale-105" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink/80 text-lg text-gold-400 ring-2 ring-gold-500/70">▶</span>
                  </span>
                </span>
                <span className="block p-4 font-bold text-ink leading-snug">{v.title}</span>
              </a>
            ))}
          </div>
        )}
        <p className="text-center mt-9">
          <a href={agency.youtubeChannelUrl} target="_blank" rel="noreferrer"
            className="inline-block rounded-full bg-ink text-gold-300 font-bold px-6 py-3 hover:bg-coal transition">
            Watch More on YouTube
          </a>
        </p>
      </section>
    </>
  );
}
