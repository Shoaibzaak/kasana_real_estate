import Image from "next/image";
import Link from "next/link";
import { agency, formatPrice, waLink, type Plot } from "@/data/site";

export function Logo({ size = 52 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Image src="/logo.jpg" alt="Kasana Real Estate logo" width={size} height={size}
        className="rounded-full ring-2 ring-gold-500/70 object-cover" />
      <span className="leading-tight">
        <span className="block font-extrabold tracking-wide text-lg sm:text-xl">KASANA</span>
        <span className="block text-[11px] tracking-[0.35em] text-gold-500 font-semibold">REAL ESTATE</span>
      </span>
    </span>
  );
}

export function Header() {
  const nav = [
    ["Home", "/"], ["Plots", "/plots-for-sale"],
    ["Sectors", "/dha-sectors"], ["Map", "/#map"],
    ["About", "/about"], ["Videos", "/#videos"], ["Contact", "/contact"],
  ] as const;
  return (
    <header className="sticky top-0 z-40 bg-ink text-white shadow-lg">
      <div className="bg-gold-500 text-ink text-center text-xs sm:text-sm font-semibold py-1.5 px-3">
        DHA Gujranwala plots &amp; sector rates — call or WhatsApp{" "}
        <a href={agency.phoneHref} className="underline underline-offset-2 animate-pulse">{agency.phoneDisplay}</a>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/" aria-label="Kasana Real Estate home"><Logo /></Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-gold-300 transition">{label}</Link>
          ))}
          <a href={waLink("Assalam o Alaikum, I want information about DHA Gujranwala plots.")}
            target="_blank" rel="noreferrer"
            className="rounded-full bg-gold-500 text-ink font-bold px-4 py-2 hover:bg-gold-400 transition">
            WhatsApp Us
          </a>
        </nav>
        <a href={agency.phoneHref}
          className="md:hidden rounded-full bg-gold-500 text-ink font-bold px-4 py-2 text-sm">
          Call Now
        </a>
      </div>
      <nav className="md:hidden flex justify-between gap-1 border-t border-white/10 px-3 py-2 text-[12px] font-medium whitespace-nowrap overflow-x-auto">
        {nav.map(([label, href]) => (
          <Link key={href} href={href} className="hover:text-gold-300">{label}</Link>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-neutral-300">
      <div className="mx-auto max-w-6xl px-4 py-12 grid gap-10 sm:grid-cols-3">
        <div>
          <div className="text-white"><Logo /></div>
          <p className="mt-4 text-sm leading-relaxed">
            {agency.tagline}. Buying, selling and investment guidance for DHA Gujranwala.
          </p>
        </div>
        <div>
          <h3 className="text-white font-bold tracking-wide mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-gold-300">About Us &amp; CEO Junaid Ashiq Kasana</Link></li>
            <li><Link href="/plots-for-sale" className="hover:text-gold-300">Plots for Sale</Link></li>
            <li><Link href="/dha-sectors" className="hover:text-gold-300">DHA Sectors &amp; Rates</Link></li>
            <li><Link href="/contact" className="hover:text-gold-300">Contact Us</Link></li>
            <li><a href={agency.youtubeChannelUrl} target="_blank" rel="noreferrer" className="hover:text-gold-300">Watch on YouTube</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold tracking-wide mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Phone / WhatsApp: <a href={agency.phoneHref} className="text-gold-300 font-semibold">{agency.phoneDisplay}</a></li>
            <li>Email: <a href={`mailto:${agency.email}`} className="text-gold-300 break-all">{agency.email}</a></li>
            <li>Area: DHA Gujranwala, Punjab, Pakistan</li>
          </ul>
        </div>
      </div>
      <div className="gold-line mx-auto max-w-6xl" />
      <p className="text-center text-xs py-5 px-4">
        © {new Date().getFullYear()} Kasana Real Estate. Prices shown are indicative — confirm the live rate before paying anything.
      </p>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={waLink("Assalam o Alaikum, I want information about DHA Gujranwala plots.")}
      target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25d366] text-white font-bold px-4 py-3 shadow-xl hover:scale-105 transition">
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current shrink-0`} aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  );
}

const shortPrice = (lakh: number) =>
  lakh >= 100
    ? `${(lakh / 100).toFixed(2).replace(/\.00$/, "").replace(/(\.\d)0$/, "$1")} crore`
    : `${lakh} lakh`;

/**
 * Plots in TABLE form (like the DHA Sectors table) — not cards.
 * Mobile (390px): Sector / Size / Price / WhatsApp only, compact text,
 * feature shown under the sector name; no sideways scrolling.
 */
export function PlotsTable({ plots }: { plots: Plot[] }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-card border border-gold-500/20">
      <table className="w-full text-left text-xs sm:text-sm">
        <thead>
          <tr className="bg-ink text-gold-300">
            <th className="px-3 py-3 sm:px-5 sm:py-4 font-bold">Sector</th>
            <th className="px-2 py-3 sm:px-5 sm:py-4 font-bold whitespace-nowrap">Size</th>
            <th className="px-2 py-3 sm:px-5 sm:py-4 font-bold whitespace-nowrap">Price (PKR)</th>
            <th className="hidden md:table-cell px-5 py-4 font-bold">Details</th>
            <th className="px-3 py-3 sm:px-5 sm:py-4 font-bold text-right">Enquire</th>
          </tr>
        </thead>
        <tbody>
          {plots.map((p, i) => (
            <tr key={p.id} className={i % 2 ? "bg-cream" : "bg-white"}>
              <td className="px-3 py-3 sm:px-5 sm:py-4">
                <span className="font-extrabold text-ink">{p.sector}</span>
                <span className="block md:hidden text-[11px] text-neutral-500 mt-0.5 leading-snug">{p.feature}</span>
              </td>
              <td className="px-2 py-3 sm:px-5 sm:py-4 whitespace-nowrap">
                <span className="rounded-full bg-gold-100 text-gold-700 font-bold px-2 py-0.5 sm:px-3 sm:py-1">{p.size}</span>
              </td>
              <td className="px-2 py-3 sm:px-5 sm:py-4 font-extrabold text-ink whitespace-nowrap" title={formatPrice(p.priceLakh)}>
                {shortPrice(p.priceLakh)}
              </td>
              <td className="hidden md:table-cell px-5 py-4 text-neutral-600">{p.feature}</td>
              <td className="px-3 py-3 sm:px-5 sm:py-4 text-right">
                <a href={waLink(`Assalam o Alaikum, I am interested in the ${p.title} (${formatPrice(p.priceLakh)}). Please share details.`)}
                  target="_blank" rel="noreferrer" aria-label={`Ask about ${p.title} on WhatsApp`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25d366] text-white font-bold px-2.5 py-2 sm:px-4 whitespace-nowrap hover:brightness-95 transition">
                  <WhatsAppIcon className="w-4 h-4" />
                  <span className="hidden min-[420px]:inline">WhatsApp</span>
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SectionTitle({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <p className="text-gold-600 font-bold tracking-[0.3em] text-xs">{kicker}</p>
      <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-ink">{title}</h2>
      {text ? <p className="mt-3 text-neutral-600 leading-relaxed">{text}</p> : null}
      <div className="gold-line w-40 mx-auto mt-5" />
    </div>
  );
}
