import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { biscuits } from "../data/flavors";
import { useCart } from "../context/CartContext";
import { CookieSketch } from "./CookieSketches";

const FILTER_TABS = [
  { id: "all", label: "All Biscuits", count: biscuits.length },
  {
    id: "Millet",
    label: "Millet Based",
    count: biscuits.filter((b) => b.base === "Millet").length,
  },
  {
    id: "Maida",
    label: "Maida Based",
    count: biscuits.filter((b) => b.base === "Maida").length,
  },
];

// Curated default preview featuring our studio biscuit photography up front
const FEATURED_ALL_IDS = [101, 114, 102, 116, 103, 111, 104, 115];

function BiscuitCard({ biscuit }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(biscuit.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

  return (
    <Link to={`/flavors/${biscuit.slug}`} className="group block h-full">
      <motion.article
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="flex h-full flex-col rounded-[22px] border-[3px] border-[#3A2418] bg-white p-3 shadow-[5px_5px_0_#3A2418] sm:p-3.5"
      >
        <div
          className="relative aspect-square w-full overflow-hidden rounded-[16px] border-2 border-[#3A2418]/15"
          style={{ backgroundColor: biscuit.color }}
        >
          <img
            src={biscuit.image}
            alt={biscuit.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={
              added
                ? `${biscuit.name} added to cart`
                : `Quick add ${biscuit.name} to cart`
            }
            className={`absolute bottom-2 right-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border-[2.5px] border-[#3A2418] shadow-[2px_2px_0_#3A2418] transition-all hover:scale-105 sm:h-9 sm:w-9 ${
              added
                ? "bg-[#3A2418] text-white"
                : "bg-white text-[#3A2418] hover:bg-[#F97316] hover:text-white"
            }`}
          >
            {added ? <Check size={15} /> : <Plus size={15} />}
          </button>
          <span className="sr-only" aria-live="polite">
            {added ? `${biscuit.name} added to cart` : ""}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-1.5 text-[11px] font-bold">
          <span
            className={`truncate ${
              biscuit.base === "Millet" ? "text-[#2F6F3E]" : "text-[#9A5B13]"
            }`}
          >
            {biscuit.base} Based
          </span>
          {biscuit.eggless && (
            <span className="shrink-0 text-[#6B5A4D]">Eggless</span>
          )}
        </div>

        <h3 className="mt-0.5 line-clamp-1 text-sm font-bold text-[#2D1C14] sm:text-[15px]">
          {biscuit.name}
        </h3>

        <p className="mt-0.5 hidden line-clamp-1 text-xs text-[#6B5A4D] sm:block">
          {biscuit.description}
        </p>

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-2">
          <span className="text-[11px] font-medium text-[#6B5A4D]">
            {biscuit.size}
          </span>
          <span className="text-sm font-extrabold text-[#F97316] tabular-nums sm:text-base">
            ₹{biscuit.price}
          </span>
        </div>
      </motion.article>
    </Link>
  );
}

export default function BiscuitShowcase() {
  const [activeBase, setActiveBase] = useState("all");

  const displayed = useMemo(() => {
    if (activeBase === "Millet") {
      return biscuits.filter((b) => b.base === "Millet");
    }
    if (activeBase === "Maida") {
      return biscuits.filter((b) => b.base === "Maida");
    }
    return FEATURED_ALL_IDS.map((id) => biscuits.find((b) => b.id === id)).filter(
      Boolean
    );
  }, [activeBase]);

  const browseHref =
    activeBase === "Millet"
      ? "/biscuits?category=Millet+Biscuits"
      : activeBase === "Maida"
        ? "/biscuits?category=Maida+Biscuits"
        : "/biscuits";

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-2.5 sm:gap-3">
          <CookieSketch className="h-10 w-10 shrink-0 sm:h-12 sm:w-12" />
          <h2 className="cartoon-title text-[2rem] leading-[0.98] sm:text-[3rem]">
            Our Signature{" "}
            <span className="text-[#F97316]">Biscuits</span>
          </h2>
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#5E4B3E] sm:text-base">
          Fresh-baked daily in wholesome Millet &amp; classic Maida bakery
          batches—crisp, buttery, and perfect with every cup of chai or coffee.
        </p>

        {/* Base Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap justify-center gap-2.5"
          role="tablist"
          aria-label="Filter biscuits by base flour"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeBase === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveBase(tab.id)}
                className={`whitespace-nowrap rounded-full border-[2.5px] border-[#3A2418] px-4 py-2 text-xs font-bold transition hover:-translate-y-0.5 sm:px-5 sm:text-sm ${
                  active
                    ? "bg-[#F97316] text-white shadow-[3px_3px_0_#3A2418]"
                    : "bg-white text-[#3A2418] hover:bg-[#FACC15]"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Mobile-First Biscuit Grid */}
      <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {displayed.map((biscuit) => (
          <BiscuitCard key={biscuit.id} biscuit={biscuit} />
        ))}
      </div>

      {/* Primary & Secondary CTAs */}
      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <Link
          to={browseHref}
          className="inline-flex items-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-[#3A2418] px-7 py-3 text-sm font-bold text-[#FFF8EB] shadow-[5px_5px_0_#F97316] transition hover:-translate-y-0.5 hover:bg-[#2D1C14]"
        >
          {activeBase === "all"
            ? `View All ${biscuits.length} Biscuits`
            : `Shop All ${activeBase} Biscuits`}
          <ArrowRight size={17} />
        </Link>

        <Link
          to="/flavors"
          className="inline-flex items-center gap-1.5 rounded-full border-[2.5px] border-[#3A2418] bg-white px-6 py-3 text-sm font-bold text-[#3A2418] shadow-[4px_4px_0_#3A2418] transition hover:-translate-y-0.5 hover:bg-[#FACC15]"
        >
          Explore Giant Cookies
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
