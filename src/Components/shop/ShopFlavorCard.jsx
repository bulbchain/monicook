import { Check, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function ShopFlavorCard({ flavor }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(flavor.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <Link to={`/flavors/${flavor.slug}`} className="group block h-full">
      <motion.article
        whileHover={{ y: -5 }}
        transition={{ duration: 0.22 }}
        className="flex h-full flex-col rounded-[24px] border-[3px] border-[#3A2418] bg-white p-4 shadow-[5px_5px_0_#3A2418] sm:p-5"
      >
        <div
          className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px]"
          style={{ background: flavor.color }}
        >
          <img
            src={flavor.image}
            alt={flavor.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#6B5A4D]">
          <span>{flavor.category}</span>
          {flavor.badge && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#F97316]">{flavor.badge}</span>
            </>
          )}
        </div>

        <h2 className="mt-1 line-clamp-1 text-lg font-bold leading-snug text-[#2D1C14] sm:text-xl">
          {flavor.name}
        </h2>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-6 text-[#5E4B3E]">
          {flavor.description}
        </p>

        <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#3A2418]/10 pt-4">
          <div>
            <p className="text-xs font-medium text-[#6B5A4D]">{flavor.size}</p>
            <p className="text-2xl font-bold leading-none text-[#2D1C14] tabular-nums">
              ₹{flavor.price}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border-[2.5px] border-[#3A2418] px-4 py-2 text-xs font-bold shadow-[3px_3px_0_#3A2418] transition active:translate-y-[1px] active:shadow-none ${
              added
                ? "bg-[#3A2418] text-white"
                : "bg-[#F97316] text-white hover:bg-[#ea660d]"
            }`}
          >
            {added ? (
              <>
                <Check size={14} />
                Added
              </>
            ) : (
              <>
                <Plus size={14} />
                Add
              </>
            )}
          </button>
        </div>
      </motion.article>
    </Link>
  );
}
