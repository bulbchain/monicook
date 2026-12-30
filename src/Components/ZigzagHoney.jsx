import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HERO_MEDIA, flavors } from "../data/flavors";
import { HeartCookieSketch, UnderlineSwooshSketch } from "./CookieSketches";

function CaramelCubesIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="h-6 w-6 text-[#3A2418]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 12.5 L14 9.5 L19 12.5 L19 18.5 L14 21.5 L9 18.5 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M9 12.5 L14 15.5 L19 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M14 15.5 V21.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M6.5 11.2 L10.2 9 L12.4 10.3 L12.4 13.5 L8.8 15.6 L6.5 14.3 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <path
        d="M15.8 7.5 L19.2 5.5 L22.2 7.3 L22.2 11 L18.8 12.9 L15.8 11.1 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.85"
      />
    </svg>
  );
}

function CookieBadgeIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="h-7 w-7 text-[#3A2418]"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="9" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="10.8" cy="11.2" r="1.2" fill="currentColor" />
      <circle cx="16.8" cy="10.5" r="1" fill="currentColor" />
      <circle cx="13.8" cy="14.5" r="1.15" fill="currentColor" />
      <circle cx="10.2" cy="17.2" r="1.1" fill="currentColor" />
      <circle cx="17.5" cy="16.8" r="1.25" fill="currentColor" />
      <circle cx="14.2" cy="19.3" r="0.8" fill="currentColor" />
    </svg>
  );
}

function PistachioIcon() {
  return (
    <svg
      viewBox="0 0 28 28"
      className="h-6 w-6 text-[#3A2418]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 5.5 C16.8 8.2 17.5 12.2 14 15.5 C10.5 12.2 11.2 8.2 14 5.5 Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="M14 7.5 V13.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
      <path
        d="M8.5 14 C11.8 14.2 14.2 16.5 13.8 20.5 C10.5 20.3 8 18 8.5 14 Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 14 C16.2 14.2 13.8 16.5 14.2 20.5 C17.5 20.3 20 18 19.5 14 Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MiniHeartOutline({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 28 26"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 23 C8.5 19.2 4 14.5 4 9.5 C4 5.8 7 3.8 10 4.6 C11.8 5.1 13.2 6.6 14 8.2 C14.8 6.6 16.2 5.1 18 4.6 C21 3.8 24 5.8 24 9.5 C24 14.5 19.5 19.2 14 23 Z"
        stroke="#F97316"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LayeredDrawingHeart({
  cx,
  cy,
  scale = 1,
  rotate = -12,
  colors,
  baseDelay = 0.2,
  dotOffset = { x: 12, y: -15 },
}) {
  const heartD =
    "M0 14 C-8 9, -15 2, -15 -6 C-15 -12, -11 -15, -6 -13.5 C-3.5 -12.8, -1.5 -11, 0 -8.5 C1.5 -11, 3.5 -12.8, 6 -13.5 C11 -15, 15 -12, 15 -6 C15 2, 8 9, 0 14 Z";

  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotate}) scale(${scale})`}>
      {/* Layer 1: Background Glow Stroke */}
      <motion.path
        d={heartD}
        stroke={colors[0]}
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(-2.4 2.2) rotate(-4)"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.9 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, delay: baseDelay, ease: "easeInOut" }}
      />

      {/* Layer 2: Mid Accent Stroke */}
      <motion.path
        d={heartD}
        stroke={colors[1]}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(-1.2 1.1) rotate(-2)"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.95 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.75,
          delay: baseDelay + 0.14,
          ease: "easeInOut",
        }}
      />

      {/* Layer 3: Crisp Top Outline */}
      <motion.path
        d={heartD}
        stroke={colors[2]}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.75,
          delay: baseDelay + 0.28,
          ease: "easeInOut",
        }}
      />

      {/* Tiny dark cocoa crumb dot popping in */}
      <motion.circle
        cx={dotOffset.x}
        cy={dotOffset.y}
        r="2"
        fill="#3A2418"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: [0, 1.35, 1], opacity: 0.85 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.35, delay: baseDelay + 0.85, ease: "easeOut" }}
      />
    </g>
  );
}

function SideHeartSwirl({ side = "left" }) {
  const isRight = side === "right";
  const delayShift = isRight ? 0.18 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`pointer-events-none absolute bottom-[8%] z-10 hidden md:block ${
        isRight
          ? "-right-16 -scale-x-100 lg:-right-[96px]"
          : "-left-16 lg:-left-[96px]"
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 112 210"
        className="h-48 w-24 lg:h-52 lg:w-[104px]"
        fill="none"
      >
        {/* Crisp vertical orange dashed S-curve (static strokeDasharray so dashes stay crisp) */}
        <path
          d="M54 8 C84 40, 88 72, 58 104 C29 136, 36 172, 68 202"
          stroke="#F97316"
          strokeWidth="2.8"
          strokeDasharray="9 9"
          strokeLinecap="round"
        />

        {/* Upper Curve Heart (Yellow -> Pink -> Tangerine) */}
        <LayeredDrawingHeart
          cx={34}
          cy={56}
          scale={0.95}
          rotate={-14}
          colors={["#FACC15", "#F472B6", "#F97316"]}
          baseDelay={0.15 + delayShift}
          dotOffset={{ x: 13, y: -16 }}
        />

        {/* Lower Curve Heart (Pink -> Yellow -> Berry Red) */}
        <LayeredDrawingHeart
          cx={80}
          cy={148}
          scale={0.86}
          rotate={12}
          colors={["#FDA4AF", "#FACC15", "#E11D48"]}
          baseDelay={0.45 + delayShift}
          dotOffset={{ x: -13, y: -15 }}
        />
      </svg>
    </motion.div>
  );
}

export default function ZigzagHoney() {
  const biscoff =
    flavors.find((f) => f.slug === "biscoff-caramel-core") || flavors[3];
  const pistachio =
    flavors.find((f) => f.slug === "pistachio-matcha-swirl") || flavors[2];

  return (
    <section className="relative overflow-hidden bg-[#FFF8EB] px-4 py-14 sm:px-6 md:px-16 lg:px-20 lg:py-20">
      <div className="relative mx-auto max-w-6xl">
        {/* Centered Headline Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center text-center"
        >
          <div className="relative inline-flex items-center justify-center">
            {/* Top-left orange spark rays */}
            <svg
              viewBox="0 0 28 28"
              className="pointer-events-none absolute -left-7 -top-2 hidden h-6 w-6 sm:block md:-left-9 md:h-7 md:w-7"
              fill="none"
              aria-hidden="true"
            >
              <path d="M18 4 L21 10" stroke="#F97316" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M9 9 L16 14" stroke="#F97316" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M6 19 L14 19" stroke="#F97316" strokeWidth="2.6" strokeLinecap="round" />
            </svg>

            <h2 className="font-['Luckiest_Guy'] text-[2.35rem] uppercase leading-[0.98] tracking-wide text-[#3A2418] sm:text-5xl md:text-[3.65rem] lg:text-[4.15rem]">
              Salted Caramel
            </h2>

            <HeartCookieSketch className="ml-2 -mt-3 h-9 w-9 sm:ml-3 sm:-mt-5 sm:h-12 sm:w-12" />
          </div>

          <div className="relative mt-0.5 inline-block">
            <span className="block font-['Luckiest_Guy'] text-[2.35rem] uppercase leading-[0.98] tracking-wide text-[#F97316] sm:text-5xl md:text-[3.65rem] lg:text-[4.15rem]">
              Biscoff Core
            </span>
            <UnderlineSwooshSketch
              className="mt-1 h-2.5 w-full opacity-90 sm:h-3"
              color="#F97316"
            />
          </div>

          {/* Floating mini heart right below headline */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-[10%] top-[68%] hidden rotate-12 md:block lg:right-[14%]"
            aria-hidden="true"
          >
            <MiniHeartOutline className="h-7 w-7" />
          </motion.div>

          <p className="mt-4 max-w-md text-sm font-medium leading-6 text-[#3A2418]/85 sm:mt-5 sm:max-w-lg sm:text-[15.5px]">
            Indulge in rich flavors with a gooey center,
            <br className="hidden sm:inline" /> perfectly baked for a
            melt-in-your-mouth experience.
          </p>
        </motion.div>

        {/* 3-Card Elevated Showcase */}
        <div className="relative mx-auto mt-10 grid max-w-[1040px] grid-cols-1 items-center gap-7 sm:mt-12 md:grid-cols-[1fr_1.18fr_1fr] md:gap-6 lg:gap-8">
          <SideHeartSwirl side="left" />
          <SideHeartSwirl side="right" />
          {/* LEFT CARD: Spiced Cookie Butter */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mx-auto w-full max-w-[320px] md:max-w-none"
          >
            <Link
              to={`/flavors/${biscoff.slug}`}
              className="group block overflow-hidden rounded-[22px] border border-[#3A2418]/25 bg-[#FFF9F0] shadow-[0_14px_30px_-14px_rgba(58,36,24,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_38px_-14px_rgba(58,36,24,0.28)]"
            >
              <div className="relative aspect-[1/1.05] w-full overflow-hidden bg-[#FBD393]">
                <img
                  src={biscoff.image}
                  alt="Spiced Cookie Butter Biscoff cookie"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="relative bg-[#FFF9F0] px-5 pb-6 pt-9 text-center">
                <span className="absolute left-1/2 top-0 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#3A2418]/15 bg-[#FFF9F0] shadow-[0_6px_14px_rgba(58,36,24,0.10)]">
                  <CaramelCubesIcon />
                </span>

                <h3 className="text-[1.15rem] font-extrabold tracking-tight text-[#2D1C14]">
                  Spiced Cookie Butter
                </h3>
                <p className="mt-1.5 text-[13px] font-medium leading-5 text-[#5A4638]">
                  Molten Biscoff center with warm spice &amp; crisp crumbs.
                </p>
              </div>
            </Link>
          </motion.div>

          {/* CENTER FEATURED CARD: Biscoff Core (Taller & Prominent) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto w-full max-w-[350px] md:max-w-none"
          >
            <Link
              to={`/flavors/${biscoff.slug}`}
              className="group relative block overflow-hidden rounded-[26px] border-[3px] border-white bg-[#FFF9F0] shadow-[0_20px_42px_-16px_rgba(58,36,24,0.30)] ring-1 ring-[#3A2418]/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_48px_-16px_rgba(58,36,24,0.36)]"
            >
              <div className="relative h-[300px] w-full overflow-hidden bg-[#F4CA60] sm:h-[340px] md:h-[370px]">
                <img
                  src={HERO_MEDIA.stack}
                  alt="Stack of warm gooey cookies with melted core and sea salt"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="relative -mt-7 rounded-t-[24px] bg-[#FFF9F0] px-6 pb-8 pt-10 text-center">
                <span className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#3A2418]/15 bg-[#FFF9F0] shadow-[0_6px_16px_rgba(58,36,24,0.12)]">
                  <CookieBadgeIcon />
                </span>

                <h3 className="text-[1.35rem] font-extrabold tracking-tight text-[#2D1C14] sm:text-[1.45rem]">
                  Biscoff Core
                </h3>
                <p className="mx-auto mt-1.5 max-w-[240px] text-[13.5px] font-medium leading-5 text-[#5A4638]">
                  Classic favorite with a rich, gooey Biscoff center &amp; sea
                  salt.
                </p>
              </div>
            </Link>
          </motion.div>

          {/* RIGHT CARD: Sea Salt & Pistachio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mx-auto w-full max-w-[320px] md:max-w-none"
          >
            <Link
              to={`/flavors/${pistachio.slug}`}
              className="group block overflow-hidden rounded-[22px] border border-[#3A2418]/25 bg-[#FFF9F0] shadow-[0_14px_30px_-14px_rgba(58,36,24,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_38px_-14px_rgba(58,36,24,0.28)]"
            >
              <div className="relative aspect-[1/1.05] w-full overflow-hidden bg-[#CDE8CE]">
                <img
                  src={pistachio.image}
                  alt="Sea Salt and Pistachio white chocolate cookie"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="relative bg-[#FFF9F0] px-5 pb-6 pt-9 text-center">
                <span className="absolute left-1/2 top-0 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#3A2418]/15 bg-[#FFF9F0] shadow-[0_6px_14px_rgba(58,36,24,0.10)]">
                  <PistachioIcon />
                </span>

                <h3 className="text-[1.15rem] font-extrabold tracking-tight text-[#2D1C14]">
                  Sea Salt &amp; Pistachio
                </h3>
                <p className="mt-1.5 text-[13px] font-medium leading-5 text-[#5A4638]">
                  Hand-roasted nuts, a hint of sea salt &amp; roasted
                  pistachios.
                </p>
              </div>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}