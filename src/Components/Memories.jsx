import { useState } from "react";
import { ChevronRight, Clock, MapPin, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { STORE_LOCATIONS, flavors } from "../data/flavors";

export default function Memories() {
  const [shopsOpen, setShopsOpen] = useState(false);
  const badgeCookie =
    flavors.find((f) => f.slug === "sea-salt-choc-chunk") || flavors[0];

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:gap-14 md:px-8 lg:py-20"
      >
        {/* Left: User's Sunburst Cookie Collage Image */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto w-full max-w-[560px] overflow-hidden rounded-[28px] border-[4px] border-[#3A2418] bg-[#FACC15] shadow-[8px_8px_0_#3A2418]"
        >
          <img
            src="/assets/aistudio/Joyful_Cookie_Sunburst_Collage_fc3f77a0.png"
            alt="Smiling woman holding a freshly baked chocolate chip cookie surrounded by cookies on an orange and yellow sunburst"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="block w-full h-auto object-cover transition-transform duration-500 hover:scale-[1.02]"
          />
        </motion.div>

        {/* Right: Bold Stacked Headline & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="memories-title text-[2.5rem] uppercase sm:text-5xl lg:text-[3.5rem]">
            <span className="inline-flex flex-wrap items-center gap-3">
              <span>We bake</span>
              <motion.span
                whileHover={{ rotate: 18, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-[3.5px] border-[#3A2418] bg-[#FACC15] p-0.5 shadow-[3px_3px_0_#3A2418] sm:h-14 sm:w-14"
              >
                <img
                  src={badgeCookie.image}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full rounded-full object-cover"
                />
              </motion.span>
            </span>
            <br />
            Cookies that
            <br />
            create smiles
            <br />
            and memories.
          </h2>

          <p className="mt-6 max-w-md text-[15px] font-semibold leading-7 text-[#4B3A2E] sm:text-base">
            Indulge in freshly baked cookies made with premium ingredients and a
            whole lot of love. Crispy edges, soft centers, and unforgettable
            taste in every bite.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/flavors"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-[#3A2418] bg-white px-7 py-3.5 text-sm font-black uppercase tracking-wide text-[#3A2418] shadow-[4px_4px_0_#3A2418] transition-all hover:-translate-y-0.5 hover:bg-[#FACC15] hover:shadow-[6px_6px_0_#3A2418]"
            >
              Explore Cookies
              <ChevronRight
                size={18}
                strokeWidth={2.75}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <button
              type="button"
              onClick={() => setShopsOpen(true)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-[#3A2418] bg-white px-6 py-3.5 text-sm font-black uppercase tracking-wide text-[#3A2418] shadow-[4px_4px_0_#3A2418] transition-all hover:-translate-y-0.5 hover:bg-[#FACC15] hover:shadow-[6px_6px_0_#3A2418]"
            >
              <MapPin size={17} strokeWidth={2.5} />
              Find Shops
            </button>
          </div>
        </motion.div>
      </motion.section>

      {/* Store Locations Modal */}
      <AnimatePresence>
        {shopsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShopsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3A2418]/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-[28px] border-[3px] border-[#3A2418] bg-[#FFF8EB] p-6 shadow-[8px_8px_0_#3A2418] sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="bakehouse-modal-title"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="bakehouse-modal-title"
                    className="text-2xl font-bold text-[#2D1C14]"
                  >
                    Visit Our Bakehouses
                  </h3>
                  <p className="mt-1 text-sm text-[#6B5A4D]">
                    Stop by for warm tray drops fresh from the oven.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShopsOpen(false)}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#3A2418] bg-white text-[#3A2418] hover:bg-[#FACC15]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {STORE_LOCATIONS.map((shop) => (
                  <div
                    key={shop.name}
                    className="rounded-2xl border-2 border-[#3A2418]/20 bg-white p-4"
                  >
                    <p className="text-base font-bold text-[#2D1C14]">
                      {shop.name}
                    </p>
                    <p className="mt-1 flex items-start gap-2 text-sm text-[#5E4B3E]">
                      <MapPin
                        size={15}
                        className="mt-0.5 shrink-0 text-[#F97316]"
                      />
                      {shop.address}
                    </p>
                    <p className="mt-1.5 flex items-center gap-2 text-xs font-medium text-[#6B5A4D]">
                      <Clock size={14} className="shrink-0 text-[#3A2418]" />
                      {shop.hours} · {shop.freshDrop}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
