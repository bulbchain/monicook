import { useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { flavors } from "../data/flavors";

const shapes = [
  "rounded-2xl",
  "rounded-[2.5rem]",
  "rounded-full",
  "rounded-2xl",
  "rounded-[2.5rem]",
  "rounded-full",
];

const marqueeItems = flavors.slice(6).map((cookie, idx) => ({
  slug: cookie.slug,
  img: cookie.image,
  name: cookie.name,
  bg: cookie.color,
  shape: shapes[idx % shapes.length],
}));

export default function ExoticFlavor() {
  const [paused, setPaused] = useState(false);
  const [reversed, setReversed] = useState(false);

  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 sm:px-6 md:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-[#2D1C14] sm:text-3xl md:text-4xl">
          Signature Batch Flavors
        </h2>

        <span className="hidden h-[2px] flex-1 bg-[#3A2418]/15 sm:block" />

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setReversed(true)}
            aria-label="Scroll marquee left"
            className={`grid h-10 w-10 place-items-center rounded-full border-[2.5px] border-[#3A2418] transition ${
              reversed
                ? "bg-[#F97316] text-white"
                : "bg-white text-[#3A2418] hover:bg-[#FACC15]"
            }`}
          >
            <ArrowLeft size={17} />
          </button>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume marquee" : "Pause marquee"}
            className="grid h-10 w-10 place-items-center rounded-full border-[2.5px] border-[#3A2418] bg-white text-[#3A2418] transition hover:bg-[#FACC15]"
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setReversed(false)}
            aria-label="Scroll marquee right"
            className={`grid h-10 w-10 place-items-center rounded-full border-[2.5px] border-[#3A2418] transition ${
              !reversed
                ? "bg-[#F97316] text-white"
                : "bg-white text-[#3A2418] hover:bg-[#FACC15]"
            }`}
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>

      <div className="marquee-group marquee-fade mt-10 space-y-8">
        <Marquee
          direction={reversed ? "right" : "left"}
          paused={paused}
          items={marqueeItems}
        />
        <Marquee
          direction={reversed ? "left" : "right"}
          paused={paused}
          items={[...marqueeItems].reverse()}
        />
      </div>
    </section>
  );
}

function Marquee({ direction, paused, items }) {
  return (
    <div className="overflow-hidden py-1">
      <div
        className={`${
          direction === "left" ? "marquee-track-left" : "marquee-track-right"
        } ${paused ? "marquee-paused" : ""}`}
      >
        {[...items, ...items, ...items].map((item, index) => (
          <Link
            key={`${item.slug}-${index}`}
            to={`/flavors/${item.slug}`}
            className="mx-3.5 w-44 shrink-0 group sm:mx-4 sm:w-48"
          >
            <div
              className={`h-44 w-full overflow-hidden border-[3px] border-[#3A2418] shadow-[5px_5px_0_#3A2418] transition-transform duration-300 group-hover:-translate-y-1 sm:h-48 ${item.shape}`}
              style={{ backgroundColor: item.bg }}
            >
              <img
                src={item.img}
                alt={item.name}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <p className="mt-3 text-center text-sm font-bold text-[#2D1C14] group-hover:text-[#F97316]">
              {item.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}