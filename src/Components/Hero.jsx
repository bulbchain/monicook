
import { ChevronRight, Flame, Gift, Heart, Leaf } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { flavors } from "../data/flavors";
import { UnderlineSwooshSketch } from "./CookieSketches";

const TRUST_ITEMS = [
  { icon: Leaf, line1: "100% Natural", line2: "Ingredients" },
  { icon: Flame, line1: "Baked Fresh", line2: "After You Order" },
  { icon: Heart, line1: "Made With", line2: "Real Love" },
];

export default function Hero() {
  const chonkCookie = flavors[0];

  return (
    <section className="mx-auto max-w-[1320px] px-3 pt-20 pb-6 sm:px-6 sm:pt-24">
      <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#FA640D] shadow-[0_18px_40px_-18px_rgba(58,36,24,0.35)]">

        {/* Desktop Yellow Curved Background */}
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          aria-hidden="true"
        >
          <path
            d="M0 535 C220 655,560 665,860 515 C1105 390,1265 235,1440 165 L1440 760 L0 760 Z"
            fill="#F9CF59"
          />
        </svg>

        {/* Mobile & Tablet Yellow Curved Background */}
        <svg
          viewBox="0 0 720 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 block h-[42%] w-full sm:h-[46%] lg:hidden"
          aria-hidden="true"
        >
          <path
            d="M0 95 C150 15, 310 15, 460 75 C565 116, 650 88, 720 38 L720 420 L0 420 Z"
            fill="#F9CF59"
          />
        </svg>

        {/* Floating Cookie Decoration (Desktop) */}
        <motion.div
          initial={{ opacity: 0, x: -24, rotate: -18 }}
          whileInView={{ opacity: 1, x: 0, rotate: -10 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.7,
            delay: 0.25,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-none absolute left-2 top-[28%] z-20 hidden lg:flex lg:flex-col lg:items-center xl:left-4 xl:top-[30%]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 44 26"
            className="mb-1 h-6 w-11"
            fill="none"
          >
            <path d="M10 20 L6 8" stroke="#FFF6E5" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M22 18 L22 4" stroke="#FFF6E5" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M34 20 L38 10" stroke="#FFF6E5" strokeWidth="3.5" strokeLinecap="round" />
          </svg>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-20 w-20 overflow-hidden rounded-full"
          >
            <img
              src={chonkCookie.image}
              alt=""
              className="h-full w-full object-cover"
            />
          </motion.div>

          <svg
            viewBox="0 0 80 120"
            className="-mt-1 ml-2 h-24 w-16"
            fill="none"
          >
            <motion.path
              d="M52 108 C22 102,8 76,26 56 C38 42,46 58,34 66 C18 76,12 40,26 16"
              stroke="#FFF6E5"
              strokeWidth="2.8"
              strokeDasharray="0.5 6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 1.2, delay: 0.45, ease: "easeInOut" }}
            />
            <motion.path
              d="M17 20 L27 12 L31 25"
              stroke="#FFF6E5"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: 1.45 }}
            />
          </svg>
        </motion.div>

        {/* Main Hero Grid */}
        <div
          className="
            relative z-10 grid items-center
            gap-4 px-4 pt-7 pb-2
            sm:gap-6 sm:px-10 sm:pt-10 sm:pb-4
            md:px-12
            lg:grid-cols-[0.82fr_1.18fr]
            lg:gap-0 lg:pl-24 lg:pr-2
            xl:pl-28
          "
        >
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 mx-auto flex w-full max-w-[540px] flex-col items-center text-center sm:items-start sm:text-left lg:mx-0"
          >
            {/* Tagline Badge */}
            <div className="relative inline-flex max-w-full items-center">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#FFF5E2] px-3.5 py-1.5 shadow-[0_6px_16px_rgba(58,36,24,0.14)] sm:gap-2.5 sm:px-4 sm:py-2">
                <span className="whitespace-nowrap text-[11px] font-bold text-[#3B1B0A] sm:text-sm">
                  Healthy &amp; Wholesome
                </span>

                <span
                  className="h-3 w-[1.5px] shrink-0 bg-[#3B1B0A]/25 sm:h-3.5"
                  aria-hidden="true"
                />

                <span className="whitespace-nowrap text-[10px] font-semibold text-[#3B1B0A]/85 sm:text-xs md:text-sm">
                  Baked after you order
                </span>
              </div>

              <svg
                viewBox="0 0 36 28"
                className="pointer-events-none -mt-6 ml-0.5 h-5 w-6 shrink-0 sm:-mt-8 sm:ml-1 sm:h-7 sm:w-9"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 22 L12 6"
                  stroke="#FFF6E5"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M12 24 L28 14"
                  stroke="#FFF6E5"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Headline */}
            <h1
              className="
                mt-4 text-[2.2rem] leading-[0.98]
                min-[390px]:text-[2.45rem]
                sm:mt-6 sm:text-5xl
                md:text-6xl
                lg:text-[3.8rem]
                xl:text-[4.25rem]
              "
            >
              <span className="cartoon-title block">
                Warm Cookies.
              </span>

              <span className="block font-['Luckiest_Guy'] tracking-wide text-[#3B1B0A] drop-shadow-[2px_2px_0_rgba(255,246,229,0.55)]">
                Gooey Centers.
              </span>

              <span className="cartoon-title block">
                Pure Crunch.
              </span>
            </h1>

            {/* Underline */}
            <div className="mt-2 w-44 sm:w-64 md:w-72">
              <UnderlineSwooshSketch
                className="h-3.5 w-full sm:h-4"
                color="#FFF6E5"
              />
            </div>

            {/* Description */}
            <p
              className="
                mt-3.5 max-w-[440px]
                text-sm font-semibold leading-6
                text-[#FFF8EE]
                sm:mt-4 sm:text-base sm:leading-7
              "
            >
              Never premade—every batch enters our oven only after your order is
              placed, crafted with real brown butter, ancient millets, and zero
              artificial flavors.
            </p>

            {/* CTA Buttons */}
            <div className="mt-5 flex w-full flex-col items-center gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              {/* Shop Cookies */}
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/flavors"
                  className="
                    group inline-flex items-center gap-3
                    whitespace-nowrap rounded-full
                    bg-[#3B1B0A] py-2 pl-5 pr-2
                    text-xs font-bold uppercase tracking-wide
                    text-[#FFF8EB]
                    shadow-[0_10px_22px_rgba(59,27,10,0.3)]
                    transition hover:bg-[#2A1205]
                    sm:pl-6 sm:text-sm
                  "
                >
                  <span>Shop Cookies</span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFD237] text-[#3B1B0A] transition-transform group-hover:translate-x-0.5">
                    <ChevronRight size={19} strokeWidth={2.8} />
                  </span>
                </Link>
              </motion.div>

              {/* Custom Box */}
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/box-builder"
                  className="
                    inline-flex items-center gap-2.5
                    whitespace-nowrap rounded-full
                    bg-[#FFF6E5] px-4 py-2.5
                    text-left text-[#3B1B0A]
                    shadow-[0_10px_22px_rgba(59,27,10,0.16)]
                    transition hover:bg-white
                    sm:px-5
                  "
                >
                  <Gift size={20} className="shrink-0 text-[#FA640D]" />

                  <span className="flex flex-col leading-tight">
                    <span className="text-[11px] font-extrabold uppercase tracking-wide sm:text-xs">
                      Build a Custom Box
                    </span>

                    <span className="text-[10px] font-bold text-[#3B1B0A]/80 sm:text-[11px]">
                      (Up to 20% off)
                    </span>
                  </span>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT COOKIE IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="
              relative mx-auto flex w-full max-w-[420px] items-center
              justify-center pt-2 pb-1
              sm:max-w-[500px] sm:pt-4
              md:max-w-[560px]
              lg:mx-0 lg:h-full lg:min-h-[480px] lg:max-w-none lg:p-0
            "
          >
            {/* Floating Cookie Decoration (Mobile & Tablet) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -16 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -10 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute left-0 top-1 z-20 flex flex-col items-center sm:left-2 sm:top-2 lg:hidden"
              aria-hidden="true"
            >
              <svg viewBox="0 0 44 26" className="mb-0.5 h-4 w-8 sm:h-5 sm:w-9" fill="none">
                <path d="M10 20 L6 8" stroke="#FFF6E5" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M22 18 L22 4" stroke="#FFF6E5" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M34 20 L38 10" stroke="#FFF6E5" strokeWidth="3.5" strokeLinecap="round" />
              </svg>

              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="h-12 w-12 overflow-hidden rounded-full sm:h-16 sm:w-16"
              >
                <img
                  src={chonkCookie.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </motion.div>

            {/* Offset -10% on mobile/tablet centers the cookie stack inside the wide PNG */}
            <img
              src="/assets/aistudio/Freshly_Baked_Chocolate_Chip_Love_09260034.png"
              alt="Freshly baked chocolate chip cookies with gooey melted chocolate"
              className="
                relative z-10 block h-auto w-[138%] shrink-0 -translate-x-[10%]
                max-w-none object-contain
                drop-shadow-[0_22px_26px_rgba(70,30,5,0.22)]
                sm:w-[126%]
                lg:absolute lg:inset-y-[-7%] lg:right-[-2%]
                lg:h-[115%] lg:w-[132%] lg:translate-x-0
                lg:object-contain
                xl:h-[120%] xl:w-[138%]
              "
            />
          </motion.div>
        </div>

        {/* Trust Strip */}
        <div
          className="
            relative z-10 px-4 pb-6 pt-3
            sm:px-10 sm:pb-8
            md:px-12
            lg:pl-24 lg:pt-2
            xl:pl-28
          "
        >
          <div
            className="
              grid grid-cols-3 gap-2 text-center
              sm:flex sm:flex-wrap sm:items-center
              sm:justify-start sm:gap-x-8 sm:gap-y-4 sm:text-left
            "
          >
            {TRUST_ITEMS.map((item, idx) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.line1}
                  className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-3"
                >
                  {idx > 0 && (
                    <span
                      className="mr-2 hidden h-9 w-[1.5px] bg-[#3B1B0A]/20 sm:mr-3 sm:block"
                      aria-hidden="true"
                    />
                  )}

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF5E2] text-[#3B1B0A] shadow-sm sm:h-10 sm:w-10">
                    <Icon size={17} strokeWidth={2.2} className="sm:h-[18px] sm:w-[18px]" />
                  </span>

                  <div className="text-[11px] font-bold leading-tight text-[#3B1B0A] sm:text-sm">
                    <p>{item.line1}</p>
                    <p>{item.line2}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
