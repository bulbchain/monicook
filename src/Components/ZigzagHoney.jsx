import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { HERO_MEDIA, flavors } from "../data/flavors";
import { HeartCookieSketch, UnderlineSwooshSketch } from "./CookieSketches";

export default function ZigzagHoney() {
  const biscoff = flavors.find((f) => f.slug === "biscoff-caramel-core") || flavors[3];
  const chonk = flavors.find((f) => f.slug === "sea-salt-choc-chunk") || flavors[0];
  const pistachio = flavors.find((f) => f.slug === "pistachio-matcha-swirl") || flavors[2];

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col items-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <h2 className="font-['Luckiest_Guy'] text-4xl tracking-wide text-[#3A2418] sm:text-6xl md:text-7xl">
            Salted Caramel
          </h2>
          <HeartCookieSketch className="h-12 w-12 sm:h-16 sm:w-16" />
        </div>

        <div className="relative -mt-1 inline-block">
          <span className="font-['Luckiest_Guy'] text-4xl tracking-wide text-[#F97316] sm:text-6xl md:text-7xl">
            Biscoff Core
          </span>
          <UnderlineSwooshSketch className="mt-0.5 h-3.5 w-full" color="#F97316" />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-[1fr_1.35fr_1fr]">
        <div className="flex flex-col justify-between gap-4">
          <div className="sticker overflow-hidden rounded-3xl bg-[#FFE8C2]">
            <img
              src={biscoff.image}
              alt="Salted caramel Biscoff stuffed cookie"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="aspect-[4/3] h-56 w-full object-cover md:h-64"
            />
          </div>
          <div className="flex items-center justify-between gap-3 px-1">
            <div>
              <p className="text-sm font-bold text-[#2D1C14]">
                Spiced Cookie Butter
              </p>
              <p className="text-xs text-[#6B5A4D]">
                Molten center · Crisp crumb
              </p>
            </div>
            <Link
              to={`/flavors/${biscoff.slug}`}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#3A2418] bg-[#FACC15] text-[#3A2418] transition hover:bg-[#F97316] hover:text-white"
              aria-label="View Biscoff Caramel cookie"
            >
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>

        <div className="sticker overflow-hidden rounded-3xl bg-[#F8CF62]">
          <img
            src={HERO_MEDIA.stack}
            alt="Stack of warm gooey chocolate chip cookies broken open"
            referrerPolicy="no-referrer"
            className="h-72 w-full object-cover md:h-full"
          />
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div className="sticker overflow-hidden rounded-3xl bg-[#DCF5D5]">
            <img
              src={pistachio.image}
              alt="Pistachio matcha white chocolate cookie"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="aspect-[4/3] h-56 w-full object-cover md:h-64"
            />
          </div>
          <div className="flex items-center justify-between gap-3 px-1">
            <div>
              <p className="text-sm font-bold text-[#2D1C14]">
                Sea Salt &amp; Pistachio
              </p>
              <p className="text-xs text-[#6B5A4D]">
                Hand-roasted nuts · Uji matcha
              </p>
            </div>
            <Link
              to={`/flavors/${chonk.slug}`}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#3A2418] bg-white text-[#3A2418] transition hover:bg-[#FACC15]"
              aria-label="View Sea Salt Chonk cookie"
            >
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}