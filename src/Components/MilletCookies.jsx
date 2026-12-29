import { motion } from "framer-motion";
import { Check, ChevronRight, Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { flavors } from "../data/flavors";
import { useCart } from "../context/CartContext";
import { GrainStalkSketch } from "./CookieSketches";

export default function MilletCookies() {
  const milletCookies = flavors.filter((f) => f.category === "Millet");
  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState(null);

  const handleAdd = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(id);
    setAddedId(id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:px-8 lg:py-16"
    >
      <div className="rounded-[30px] border-[3px] border-[#3A2418] bg-[#F4ECD9] p-6 shadow-[8px_8px_0_#3A2418] sm:p-10">
        {/* Header Row */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <GrainStalkSketch className="h-12 w-12 sm:h-14 sm:w-14" />
              <h2 className="font-['Luckiest_Guy'] text-3xl leading-[1.02] tracking-wide text-[#3A2418] sm:text-4xl md:text-5xl">
                Ragi, Jowar &amp;{" "}
                <span className="text-[#F97316]">Millet Bakes</span>
              </h2>
            </div>

            <p className="mt-3 max-w-2xl text-sm font-medium leading-6 text-[#4D3B2F] sm:text-base">
              Wholesome ancient-grain cookies made with stone-ground ragi,
              jowar, and bajra, naturally sweetened with jaggery or wildflower
              honey. Zero maida, zero artificial flavors—baked fresh only after
              you place your order.
            </p>
          </div>

          <Link
            to="/flavors?category=Millet"
            className="group inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-[#3A2418] bg-white px-5 py-2.5 text-sm font-bold text-[#3A2418] shadow-[4px_4px_0_#3A2418] transition hover:-translate-y-0.5 hover:bg-[#FACC15]"
          >
            Explore Millet Range
            <ChevronRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* 4-Card Wholesome Millet Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {milletCookies.map((cookie) => (
            <Link
              key={cookie.id}
              to={`/flavors/${cookie.slug}`}
              className="group flex h-full flex-col rounded-[22px] border-[3px] border-[#3A2418] bg-white p-4 shadow-[5px_5px_0_#3A2418] transition hover:-translate-y-1"
            >
              <div
                className="relative aspect-square w-full overflow-hidden rounded-[16px]"
                style={{ backgroundColor: cookie.color }}
              >
                <img
                  src={cookie.image}
                  alt={cookie.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <p className="mt-3 text-xs font-medium text-[#6B5A4D]">
                {cookie.grainNote || "Ancient Grain"} ·{" "}
                <span className="font-semibold text-[#3A2418]">Eggless</span>
              </p>

              <h3 className="mt-1 line-clamp-1 text-lg font-bold text-[#2D1C14]">
                {cookie.name}
              </h3>

              <p className="mt-1 line-clamp-2 flex-1 text-xs leading-5 text-[#5E4B3E] sm:text-sm">
                {cookie.description}
              </p>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#3A2418]/10 pt-3">
                <span className="text-xl font-bold text-[#2D1C14] tabular-nums">
                  ₹{cookie.price}
                </span>

                <button
                  type="button"
                  onClick={(e) => handleAdd(e, cookie.id)}
                  className={`inline-flex items-center gap-1 rounded-full border-2 border-[#3A2418] px-3.5 py-1.5 text-xs font-bold shadow-[2px_2px_0_#3A2418] transition ${
                    addedId === cookie.id
                      ? "bg-[#3A2418] text-white"
                      : "bg-[#F97316] text-white hover:bg-[#ea660d]"
                  }`}
                >
                  {addedId === cookie.id ? (
                    <>
                      <Check size={13} />
                      Added
                    </>
                  ) : (
                    <>
                      <Plus size={13} />
                      Add
                    </>
                  )}
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
