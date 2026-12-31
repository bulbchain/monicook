import { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Gift, Plus, RotateCcw, ShoppingBag, X } from "lucide-react";
import { Link } from "react-router-dom";
import { allProducts, biscuits, BOX_OPTIONS, flavors } from "../../data/flavors";
import { useCart } from "../../context/CartContext";
import { CookieSketch, HeartCookieSketch } from "../CookieSketches";

export default function BoxBuilder() {
  const { addCustomBox } = useCart();
  const [selectedBox, setSelectedBox] = useState(BOX_OPTIONS[1]); // Default Box of 6
  const [pickerFilter, setPickerFilter] = useState("all"); // all | biscuit | cookie
  const [picked, setPicked] = useState([]);
  const [giftNote, setGiftNote] = useState("");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const boxTrayRef = useRef(null);

  const pickerItems = useMemo(() => {
    if (pickerFilter === "biscuit") return biscuits;
    if (pickerFilter === "cookie") return flavors;
    return allProducts;
  }, [pickerFilter]);

  const scrollToBox = () => {
    boxTrayRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isFull = picked.length >= selectedBox.count;

  const rawTotal = useMemo(
    () => picked.reduce((sum, cookie) => sum + cookie.price, 0),
    [picked]
  );

  const discountAmount = isFull ? rawTotal * selectedBox.discount : 0;
  const finalPrice = rawTotal - discountAmount;

  const handleSelectBoxSize = (option) => {
    setSelectedBox(option);
    if (picked.length > option.count) {
      setPicked((prev) => prev.slice(0, option.count));
    }
  };

  const handleAddCookie = (cookie) => {
    if (picked.length >= selectedBox.count) return;
    setPicked((prev) => [...prev, cookie]);
  };

  const handleRemoveSlot = (indexToRemove) => {
    setPicked((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleClear = () => {
    setPicked([]);
  };

  const handleAddBoxToCart = () => {
    if (!isFull) return;

    const counts = picked.reduce((acc, item) => {
      acc[item.name] = (acc[item.name] || 0) + 1;
      return acc;
    }, {});

    const summary = Object.entries(counts)
      .map(([name, qty]) => `${qty}× ${name}`)
      .join(", ");

    addCustomBox({
      name: `Custom ${selectedBox.label}`,
      slug: "box-builder",
      price: Math.round(finalPrice),
      size: `${selectedBox.count} Treats · ${Math.round(selectedBox.discount * 100)}% Off`,
      category: "Custom Box",
      image: picked[0]?.image || allProducts[0].image,
      color: "#FFE2B5",
      customSummary: summary,
      giftNote: giftNote.trim() || undefined,
    });

    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
    }, 1800);
  };

  const emptySlots = Math.max(0, selectedBox.count - picked.length);

  return (
    <main className="min-h-screen bg-[#FFF8EB] pt-24 pb-28 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <CookieSketch className="h-12 w-12" />
              <h1 className="cartoon-title text-3xl sm:text-5xl">
                Build Your Box
              </h1>
              <HeartCookieSketch className="hidden h-10 w-10 sm:block" />
            </div>
            <p className="mt-3 max-w-xl text-base font-medium text-[#5E4B3E]">
              Mix and match healthy biscuits &amp; warm-baked cookies and unlock
              up to <span className="font-bold text-[#F97316]">20% off</span>{" "}
              your custom gift box.
            </p>
          </div>

          {/* Box Size Selector */}
          <div className="flex flex-wrap gap-2">
            {BOX_OPTIONS.map((option) => {
              const active = selectedBox.id === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelectBoxSize(option)}
                  className={`whitespace-nowrap rounded-full border-[2.5px] border-[#3A2418] px-4 py-2 text-sm font-bold transition ${
                    active
                      ? "bg-[#F97316] text-white shadow-[3px_3px_0_#3A2418]"
                      : "bg-white text-[#3A2418] hover:bg-[#FACC15]"
                  }`}
                >
                  {option.label} ({Math.round(option.discount * 100)}% off)
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Workspace */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.45fr_0.9fr]">
          {/* Left: Cookie Picker Grid */}
          <section>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#2D1C14]">
                Tap biscuits or cookies to pack your box
              </h2>
              <span className="text-sm font-semibold text-[#6B5A4D] tabular-nums">
                {picked.length} / {selectedBox.count} selected
              </span>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {[
                { id: "all", label: `All (${allProducts.length})` },
                { id: "biscuit", label: `Biscuits (${biscuits.length})` },
                { id: "cookie", label: `Cookies (${flavors.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPickerFilter(tab.id)}
                  className={`whitespace-nowrap rounded-full border-2 border-[#3A2418] px-3.5 py-1.5 text-xs font-bold transition ${
                    pickerFilter === tab.id
                      ? "bg-[#3A2418] text-[#FFF8EB]"
                      : "bg-white text-[#3A2418] hover:bg-[#FACC15]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {pickerItems.map((cookie) => (
                <motion.button
                  key={cookie.id}
                  type="button"
                  disabled={isFull}
                  whileHover={isFull ? {} : { y: -4 }}
                  whileTap={isFull ? {} : { scale: 0.97 }}
                  onClick={() => handleAddCookie(cookie)}
                  className={`group flex flex-col overflow-hidden rounded-[22px] border-[3px] border-[#3A2418] bg-white p-3 text-left shadow-[4px_4px_0_#3A2418] transition ${
                    isFull
                      ? "cursor-not-allowed opacity-65"
                      : "hover:bg-[#FFF5DF]"
                  }`}
                >
                  <div
                    className="relative aspect-square w-full overflow-hidden rounded-2xl"
                    style={{ backgroundColor: cookie.color }}
                  >
                    <img
                      src={cookie.image}
                      alt={cookie.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {!isFull && (
                      <span className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#3A2418] bg-white text-[#3A2418] shadow-sm transition group-hover:bg-[#F97316] group-hover:text-white">
                        <Plus size={16} />
                      </span>
                    )}
                  </div>

                  <p className="mt-3 line-clamp-1 text-sm font-bold text-[#2D1C14]">
                    {cookie.name}
                  </p>
                  <p className="mt-0.5 flex items-center justify-between text-xs text-[#6B5A4D]">
                    <span>{cookie.category}</span>
                    <span className="font-bold text-[#F97316] tabular-nums">
                      ₹{cookie.price}
                    </span>
                  </p>
                </motion.button>
              ))}
            </div>
          </section>

          {/* Right: Live Cookie Box Tray */}
          <aside
            ref={boxTrayRef}
            className="scroll-mt-24 rounded-[28px] border-[3px] border-[#3A2418] bg-white p-6 shadow-[7px_7px_0_#3A2418] lg:sticky lg:top-24"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-[#2D1C14]">
                  Your {selectedBox.label}
                </h2>
                <p className="text-xs font-medium text-[#6B5A4D]">
                  {isFull
                    ? `Box complete — ${Math.round(selectedBox.discount * 100)}% discount unlocked!`
                    : `Pick ${emptySlots} more ${emptySlots === 1 ? "treat" : "treats"} to unlock savings`}
                </p>
              </div>
              {picked.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 rounded-full border-2 border-[#3A2418]/20 px-3 py-1 text-xs font-semibold text-[#5E4B3E] hover:border-[#3A2418] hover:text-[#3A2418]"
                >
                  <RotateCcw size={12} />
                  Reset
                </button>
              )}
            </div>

            {/* Visual Progress Bar */}
            <div className="mt-4 h-3 w-full overflow-hidden rounded-full border-2 border-[#3A2418] bg-[#FFF8EB]">
              <motion.div
                className="h-full bg-[#F97316]"
                animate={{
                  width: `${(picked.length / selectedBox.count) * 100}%`,
                }}
                transition={{ duration: 0.25 }}
              />
            </div>

            {/* Visual Box Slots */}
            <div
              className={`mt-5 grid gap-2.5 rounded-2xl border-2 border-dashed border-[#3A2418]/30 bg-[#FFF8EB] p-3 ${
                selectedBox.count === 12 ? "grid-cols-4" : "grid-cols-3"
              }`}
            >
              <AnimatePresence>
                {picked.map((cookie, idx) => (
                  <motion.button
                    key={`${cookie.id}-${idx}`}
                    type="button"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    onClick={() => handleRemoveSlot(idx)}
                    title={`Remove ${cookie.name}`}
                    className="group relative aspect-square overflow-hidden rounded-xl border-2 border-[#3A2418] bg-white"
                  >
                    <img
                      src={cookie.image}
                      alt={cookie.name}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#3A2418]/60 text-white opacity-0 transition group-hover:opacity-100">
                      <X size={16} />
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>

              {Array.from({ length: emptySlots }).map((_, idx) => (
                <div
                  key={`empty-${idx}`}
                  className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-[#3A2418]/25 text-xs font-semibold text-[#8E7A6B]"
                >
                  {picked.length + idx + 1}
                </div>
              ))}
            </div>

            {/* Optional Gift Note */}
            <div className="mt-5">
              <label
                htmlFor="gift-note"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#5E4B3E]"
              >
                <Gift size={14} className="text-[#F97316]" />
                Gift Note (optional)
              </label>
              <input
                id="gift-note"
                type="text"
                maxLength={80}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a sweet message for the ribbon card..."
                className="w-full rounded-xl border-2 border-[#3A2418] bg-[#FFF8EB] px-3.5 py-2.5 text-sm font-medium outline-none focus:bg-white focus:ring-2 focus:ring-[#F97316]/30"
              />
            </div>

            {/* Pricing Breakdown */}
            <div className="mt-5 space-y-2 border-t border-[#3A2418]/15 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#5E4B3E]">Items total</span>
                <span className="font-semibold tabular-nums">
                  ₹{rawTotal.toFixed(0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5E4B3E]">
                  Box savings ({Math.round(selectedBox.discount * 100)}%)
                </span>
                <span className="font-bold text-[#F97316] tabular-nums">
                  −₹{discountAmount.toFixed(0)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#3A2418]/15 pt-3 text-lg font-bold text-[#2D1C14]">
                <span>Box total</span>
                <span className="tabular-nums">₹{Math.round(finalPrice)}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={!isFull}
              onClick={handleAddBoxToCart}
              className={`mt-5 flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-[#3A2418] py-3.5 text-sm font-bold shadow-[4px_4px_0_#3A2418] transition ${
                isFull
                  ? "bg-[#F97316] text-white hover:-translate-y-0.5 hover:bg-[#ea660d]"
                  : "cursor-not-allowed bg-[#E7DED0] text-[#7D6B5D] shadow-none"
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check size={18} />
                  Box Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingBag size={18} />
                  {isFull
                    ? "Add Custom Box to Cart"
                    : `Pick ${emptySlots} more to add`}
                </>
              )}
            </button>

            {addedFeedback && (
              <Link
                to="/cart"
                className="mt-3 block text-center text-sm font-bold text-[#F97316] hover:underline"
              >
                Go to Cart & Checkout →
              </Link>
            )}
          </aside>
        </div>
      </div>

      {/* Sticky Mobile Box Progress Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-[#3A2418] bg-[#FFF8EB]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#3A2418] tabular-nums">
              {picked.length} / {selectedBox.count} picked
              {isFull && (
                <span className="ml-1.5 text-[#F97316]">
                  · {Math.round(selectedBox.discount * 100)}% off
                </span>
              )}
            </p>
            <p className="text-sm font-extrabold text-[#2D1C14] tabular-nums">
              ₹{Math.round(finalPrice)}
            </p>
          </div>

          <button
            type="button"
            onClick={isFull ? handleAddBoxToCart : scrollToBox}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-[2.5px] border-[#3A2418] bg-[#F97316] px-4 py-2 text-xs font-bold text-white shadow-[3px_3px_0_#3A2418] active:translate-y-[1px] active:shadow-none"
          >
            <ShoppingBag size={14} />
            {isFull ? (addedFeedback ? "Added!" : "Add Box") : "View Box"}
          </button>
        </div>
      </div>
    </main>
  );
}
