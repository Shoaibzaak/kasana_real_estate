import Image from "next/image";
import Link from "next/link";
import { agency, waLink } from "@/data/site";

/**
 * About / CEO profile section — reused on the home page and /about.
 * Facts provided by the client: CEO of Kasana Real Estate, 10 years of
 * real estate business experience, leadership coach, motivational speaker.
 * CEO name was not provided, so the title is used as the heading.
 */
export default function CeoAbout({ detailed = false }: { detailed?: boolean }) {
  return (
    <section id="about" className="hero-pattern scroll-mt-32 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative justify-self-center">
          <Image
            src="/ceo.jpg"
            alt="CEO of Kasana Real Estate, DHA Gujranwala — leadership coach and motivational speaker with 10 years of real estate experience"
            width={640}
            height={640}
            className="h-72 w-72 rounded-3xl object-cover shadow-glow ring-4 ring-gold-500/60 sm:h-96 sm:w-96"
          />
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold-500 px-5 py-2 text-sm font-extrabold text-ink shadow-lg">
            10 Years of Experience
          </span>
        </div>

        <div className="pt-4 lg:pt-0">
          <p className="text-xs font-bold tracking-[0.3em] text-gold-300">
            ABOUT KASANA REAL ESTATE
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
            Meet the <span className="text-gold-400">CEO</span> of Kasana Real Estate
          </h2>
          <p className="mt-2 font-semibold text-gold-300">
            CEO, Kasana Real Estate · DHA Gujranwala
          </p>

          <p className="mt-5 leading-relaxed text-neutral-300">
            With 10 years of experience in the real estate business, the CEO of
            Kasana Real Estate leads the company with one clear promise: honest
            guidance for every buyer and seller in DHA Gujranwala. From your
            first plot enquiry to the final transfer, our team explains each
            step in simple words — sector rates, possession, development
            charges and dues — so you can decide with full confidence.
          </p>
          {detailed && (
            <p className="mt-4 leading-relaxed text-neutral-300">
              Beyond real estate, he is a leadership coach and motivational
              speaker who believes that strong values build strong business.
              That same belief guides Kasana Real Estate: clear information,
              fair dealing, and long-term trust with every client — whether
              you are buying your first 5 Marla plot or investing in a
              commercial opportunity in DHA Gujranwala.
            </p>
          )}

          <ul className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              ["10 Years", "Real Estate Business Experience"],
              ["Leadership Coach", "Guiding Teams & Clients"],
              ["Motivational Speaker", "Values-Driven Leadership"],
            ].map(([title, text]) => (
              <li
                key={title}
                className="rounded-2xl border border-gold-500/30 bg-white/5 px-4 py-4"
              >
                <p className="font-extrabold text-gold-300">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-400">{text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={agency.phoneHref}
              className="rounded-full bg-gold-500 px-6 py-3 font-extrabold text-ink transition hover:bg-gold-400"
            >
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
            {!detailed && (
              <Link
                href="/about"
                className="rounded-full border border-white/25 px-6 py-3 font-bold text-white transition hover:border-gold-500 hover:text-gold-300"
              >
                More About Us
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
