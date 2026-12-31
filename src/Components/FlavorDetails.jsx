import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Flame, Gift, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { getProductBySlug, getRelatedProducts } from "../data/flavors";
import { useCart } from "../context/CartContext";
import ShopFlavorCard from "./shop/ShopFlavorCard";
import { HeartCookieSketch } from "./CookieSketches";

function RatingBar({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-xs font-semibold text-[#5E4B3E]">{label}</span>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map((step) => (
          <span
            key={step}
            className={`h-2.5 w-6 rounded-full border border-[#3A2418] ${
              step <= value ? "bg-[#F97316]" : "bg-[#FFF8EB]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function FlavorDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  const flavor = getProductBySlug(slug);
  const related = flavor ? getRelatedProducts(flavor.id, 3) : [];
  const isBiscuit = flavor?.productType === "biscuit";

  if (!flavor) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EB] px-6 text-center">
        <h1 className="text-3xl font-bold text-[#2D1C14]">Treat Not Found</h1>
        <p className="mt-3 text-[#6B5A4D]">
          This biscuit or cookie batch isn&apos;t in our oven right now.
        </p>
        <Link
          to="/biscuits"
          className="mt-8 inline-flex items-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-white px-6 py-3 text-sm font-bold shadow-[4px_4px_0_#3A2418] hover:bg-[#FACC15]"
        >
          <ArrowLeft size={16} />
          Back to Biscuits
        </Link>
      </main>
    );
  }

  const handleAdd = () => {
    addToCart(flavor.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <main className="min-h-screen bg-[#FFF8EB] pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[#5E4B3E] hover:text-[#F97316]"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Cookie Image Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            className="overflow-hidden rounded-[32px] border-[3px] border-[#3A2418] shadow-[8px_8px_0_#3A2418]"
            style={{ backgroundColor: flavor.color }}
          >
            <img
              src={flavor.image}
              alt={flavor.name}
              referrerPolicy="no-referrer"
              className="aspect-square w-full object-cover"
            />
          </motion.div>

          {/* Purchase Details */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 }}
            className="flex flex-col"
          >
            <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-[#6B5A4D]">
              {isBiscuit && flavor.base && (
                <span
                  className={
                    flavor.base === "Millet"
                      ? "text-[#2F6F3E]"
                      : "text-[#9A5B13]"
                  }
                >
                  {flavor.base} Based
                </span>
              )}
              {isBiscuit && flavor.base && <span aria-hidden="true">·</span>}
              <span>{flavor.category}</span>
              <span aria-hidden="true">·</span>
              <span>{flavor.size}</span>
              {flavor.eggless && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Eggless</span>
                </>
              )}
              {flavor.nutFree && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Nut-Free</span>
                </>
              )}
            </div>

            <div className="mt-2 flex items-center gap-3">
              <h1 className="text-3xl font-bold leading-tight text-[#2D1C14] sm:text-4xl lg:text-5xl">
                {flavor.name}
              </h1>
              <HeartCookieSketch className="h-9 w-9" />
            </div>

            <p className="mt-4 text-base leading-7 text-[#5E4B3E] sm:text-lg">
              {flavor.description}
            </p>

            <p className="mt-6 text-4xl font-bold text-[#F97316] tabular-nums sm:text-5xl">
              ₹{flavor.price}
            </p>

            {/* Texture & Allergen Card */}
            <div className="mt-6 space-y-3 rounded-2xl border-2 border-[#3A2418]/20 bg-white p-5">
              <RatingBar
                label={isBiscuit ? "Crispness" : "Gooey Chewiness"}
                value={isBiscuit ? (flavor.crispness ?? flavor.chewiness) : flavor.chewiness}
              />
              <RatingBar label="Sweetness Level" value={flavor.sweetness} />
              <p className="border-t border-[#3A2418]/10 pt-3 text-xs text-[#5E4B3E]">
                <span className="font-bold text-[#2D1C14]">Allergens:</span>{" "}
                {flavor.allergens}
              </p>
              <p className="flex items-start gap-2 text-xs text-[#5E4B3E]">
                <Flame size={14} className="mt-0.5 shrink-0 text-[#F97316]" />
                <span>
                  <span className="font-bold text-[#2D1C14]">
                    {isBiscuit ? "Serving Tip: " : "Reheat Tip: "}
                  </span>
                  {flavor.reheatTip}
                </span>
              </p>
              <p className="border-t border-[#3A2418]/10 pt-3 text-xs font-semibold text-[#3A2418]">
                Baked fresh only after you order · Zero artificial flavors · No
                premade stock
              </p>
            </div>

            {/* Qty + Add to Cart */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-4 rounded-full border-[3px] border-[#3A2418] bg-white px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="text-lg font-bold leading-none text-[#3A2418]"
                >
                  −
                </button>
                <span className="min-w-[20px] text-center font-bold tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="text-lg font-bold leading-none text-[#3A2418]"
                >
                  +
                </button>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleAdd}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-[5px_5px_0_#3A2418] transition hover:-translate-y-0.5 hover:bg-[#ea660d] sm:flex-none sm:px-8"
              >
                {added ? (
                  <>
                    <Check size={18} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <Plus size={18} />
                    Add to Cart
                  </>
                )}
              </motion.button>

              <Link
                to="/cart"
                className="flex items-center justify-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-white px-6 py-3 text-sm font-bold text-[#3A2418] shadow-[4px_4px_0_#3A2418] transition hover:bg-[#FACC15]"
              >
                <ShoppingBag size={18} />
                View Cart
              </Link>
            </div>

            <Link
              to="/box-builder"
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-2xl border-2 border-[#3A2418]/20 bg-[#FACC15]/35 px-4 py-2.5 text-xs font-bold text-[#3A2418] transition hover:border-[#3A2418] hover:bg-[#FACC15]/60 sm:text-sm"
            >
              <Gift size={16} className="shrink-0 text-[#F97316]" />
              <span>
                Mix into a Custom Box &amp; save up to{" "}
                <span className="text-[#F97316]">20% off</span> →
              </span>
            </Link>
          </motion.div>
        </div>

        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-bold text-[#2D1C14] sm:text-3xl">
              Pair It With
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ShopFlavorCard key={item.id} flavor={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
