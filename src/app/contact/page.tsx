import type { Metadata } from "next";
import Image from "next/image";
import { agency, waLink } from "@/data/site";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Kasana Real Estate | DHA Gujranwala",
  description: "Contact Kasana Real Estate for DHA Gujranwala plots. Call or WhatsApp +92 302 9293099, email junaidashiq635@gmail.com.",
};

export default function Contact() {
  return (
    <>
      <section className="hero-pattern text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16 text-center">
          <p className="text-gold-300 font-bold tracking-[0.3em] text-xs">CONTACT</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold">Talk to Kasana Real Estate</h1>
          <p className="mt-3 text-neutral-300">Buying, selling or just checking rates in DHA Gujranwala — message us any time.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16 grid gap-8 lg:grid-cols-2 items-start">
        <div className="rounded-2xl bg-ink text-white p-7 shadow-card">
          <Image src="/logo.jpg" alt="Kasana Real Estate logo" width={110} height={110}
            className="rounded-full ring-2 ring-gold-500/70 object-cover" />
          <h2 className="mt-5 text-2xl font-extrabold">Kasana Real Estate</h2>
          <p className="text-neutral-400 text-sm mt-1">DHA Gujranwala · Plots · Buying &amp; Selling Guidance</p>
          <ul className="mt-6 space-y-4 text-sm">
            <li>
              <span className="block text-gold-300 font-bold tracking-wider text-xs">PHONE / WHATSAPP</span>
              <a href={agency.phoneHref} className="text-lg font-extrabold">{agency.phoneDisplay}</a>
            </li>
            <li>
              <span className="block text-gold-300 font-bold tracking-wider text-xs">EMAIL</span>
              <a href={`mailto:${agency.email}`} className="font-semibold break-all">{agency.email}</a>
            </li>
            <li>
              <span className="block text-gold-300 font-bold tracking-wider text-xs">YOUTUBE</span>
              <a href={agency.youtubeChannelUrl} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-4">Watch our DHA Gujranwala video</a>
            </li>
          </ul>
          <a href={waLink("Assalam o Alaikum, I want information about DHA Gujranwala plots.")}
            target="_blank" rel="noreferrer"
            className="mt-7 block text-center rounded-xl bg-[#25d366] text-white font-extrabold py-3 hover:brightness-95 transition">
            Chat on WhatsApp
          </a>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
