import { motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const patterns = [
  "pattern-stripes",
  "pattern-arcs",
  "pattern-rays",
  "pattern-grid",
];

export default function FlavorCard({ flavor }) {
  const pattern = patterns[(flavor.id - 1) % patterns.length];
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(flavor.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

  return (
    <Link to={`/flavors/${flavor.slug}`} className="group block">
      <motion.div
        whileHover={{ y: -6, rotate: flavor.id % 2 === 0 ? 1 : -1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="cursor-pointer"
      >
        <div
          className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[22px] border-[3px] border-[#3A2418] shadow-[5px_5px_0_#3A2418]"
          style={{ backgroundColor: flavor.color }}
        >
          <div
            className={`pointer-events-none absolute inset-0 ${pattern} opacity-20`}
          />

          <img
            src={flavor.image}
            alt={flavor.name}
            referrerPolicy="no-referrer"
            className="relative z-10 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={
              added
                ? `${flavor.name} added to cart`
                : `Quick add ${flavor.name} to cart`
            }
            className={`absolute bottom-2.5 right-2.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border-[2.5px] border-[#3A2418] shadow-[2px_2px_0_#3A2418] transition-all hover:scale-105 ${
              added
                ? "bg-[#3A2418] text-white"
                : "bg-white text-[#3A2418] hover:bg-[#F97316] hover:text-white"
            }`}
          >
            {added ? <Check size={16} /> : <Plus size={16} />}
          </button>
          <span className="sr-only" aria-live="polite">
            {added ? `${flavor.name} added to cart` : ""}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-1 text-center text-sm font-bold text-[#2D1C14] sm:text-[15px]">
          {flavor.name}
        </h3>

        <p className="mt-0.5 text-center text-sm font-bold text-[#F97316] tabular-nums">
          ₹{flavor.price}
        </p>
      </motion.div>
    </Link>
  );
}
