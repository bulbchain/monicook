import { motion } from "framer-motion";

const heartPath = `
M21 39
C15 34 8 25 8 18
C8 10 14 8 18 11
C20 13 21 17 22 19
C22 16 24 10 30 9
C37 8 40 14 39 20
C38 28 32 34 21 39
`;

const bittenCookiePath = `
M24 6
C14 6 6 14 6 24
C6 34 14 42 24 42
C34 42 42 34 42 24
C42 21 41.2 18.8 40.2 17
C37.5 18 34.4 16.4 33.8 13.8
C31.5 13.6 29.8 11.4 30.2 8.8
C28.4 7 26.2 6 24 6 Z
`;

const chips = [
  { cx: 16, cy: 19, r: 2.3, delay: 0.72 },
  { cx: 24, cy: 16, r: 1.9, delay: 0.8 },
  { cx: 15, cy: 29, r: 2.1, delay: 0.88 },
  { cx: 25, cy: 27, r: 2.6, delay: 0.94 },
  { cx: 33, cy: 28, r: 1.8, delay: 1.0 },
  { cx: 22, cy: 35, r: 1.9, delay: 1.06 },
];

const crumbs = [
  { cx: 38, cy: 10, r: 1.6, delay: 1.0 },
  { cx: 43, cy: 14, r: 1.2, delay: 1.12 },
  { cx: 41, cy: 7, r: 1.1, delay: 1.18 },
];

/**
 * Multi-layer hand-drawn bitten cookie SVG animation matching the sketchy heart style.
 */
export function CookieSketch({ className = "h-12 w-12" }) {
  return (
    <motion.div
      initial={{ rotate: -14, scale: 0.85 }}
      whileInView={{
        rotate: [-14, -4, -8],
        scale: [0.92, 1.06, 1],
      }}
      viewport={{ once: false, amount: 0.7 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`relative shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full overflow-visible" fill="none">
        {/* Layer 1: Warm Butter Halo */}
        <motion.path
          d={bittenCookiePath}
          stroke="#FDE68A"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(-3, 3) rotate(-4 24 24)"
          initial={{ pathLength: 0, opacity: 0.7 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.7 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
        />

        {/* Layer 2: Golden Crust */}
        <motion.path
          d={bittenCookiePath}
          stroke="#FDBA74"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(-1.4, 1.4) rotate(-2 24 24)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.7 }}
          transition={{ duration: 0.85, delay: 0.14, ease: "easeInOut" }}
        />

        {/* Layer 3: Cocoa Outline */}
        <motion.path
          d={bittenCookiePath}
          fill="#FFF1D0"
          fillOpacity={0.55}
          stroke="#3A2418"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.7 }}
          transition={{ duration: 0.85, delay: 0.28, ease: "easeInOut" }}
        />

        {/* Chocolate Chips popping in */}
        {chips.map((chip, idx) => (
          <motion.circle
            key={idx}
            cx={chip.cx}
            cy={chip.cy}
            r={chip.r}
            fill={idx % 2 === 0 ? "#3A2418" : "#9A4A1C"}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: [0, 1.35, 1], opacity: 1 }}
            viewport={{ once: false, amount: 0.7 }}
            transition={{
              duration: 0.35,
              delay: chip.delay,
              ease: "easeOut",
            }}
            style={{ transformOrigin: `${chip.cx}px ${chip.cy}px` }}
          />
        ))}

        {/* Floating Crumbs flying off the bite */}
        {crumbs.map((crumb, idx) => (
          <motion.circle
            key={`c-${idx}`}
            cx={crumb.cx}
            cy={crumb.cy}
            r={crumb.r}
            fill="#F97316"
            initial={{ scale: 0, opacity: 0, y: 4 }}
            whileInView={{
              scale: [0, 1.2, 1],
              opacity: [0, 1, 0.85],
              y: [4, -3, 0],
            }}
            viewport={{ once: false, amount: 0.7 }}
            transition={{
              duration: 0.55,
              delay: crumb.delay,
              ease: "easeOut",
            }}
            style={{ transformOrigin: `${crumb.cx}px ${crumb.cy}px` }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

/**
 * Upgraded 3-layer sketchy heart SVG with tiny cocoa crumb sparkles.
 */
export function HeartCookieSketch({ className = "h-11 w-11" }) {
  return (
    <motion.div
      initial={{ rotate: -18, scale: 0.82 }}
      whileInView={{
        rotate: -10,
        scale: [0.92, 1.1, 1],
      }}
      viewport={{ once: false, amount: 0.75 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className={`relative shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full overflow-visible" fill="none">
        <motion.path
          d={heartPath}
          stroke="#FDE68A"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(-3,3) rotate(-3 24 24)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.75 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
        />

        <motion.path
          d={heartPath}
          stroke="#FDBA74"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(-1.5,1.5) rotate(-1 24 24)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.75 }}
          transition={{ duration: 0.85, delay: 0.14, ease: "easeInOut" }}
        />

        <motion.path
          d={heartPath}
          stroke="#F97316"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.75 }}
          transition={{ duration: 0.85, delay: 0.28, ease: "easeInOut" }}
        />

        {/* Delicate cocoa twinkle crumbs */}
        {[
          { cx: 7, cy: 10, r: 1.4, delay: 0.85 },
          { cx: 40, cy: 8, r: 1.7, delay: 0.95 },
          { cx: 36, cy: 36, r: 1.2, delay: 1.05 },
        ].map((dot, idx) => (
          <motion.circle
            key={idx}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill="#3A2418"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: [0, 1.4, 1], opacity: 0.85 }}
            viewport={{ once: false, amount: 0.75 }}
            transition={{ duration: 0.4, delay: dot.delay }}
            style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

/**
 * Hand-drawn rising aroma / steam curls for fresh-baked cookie highlights.
 */
export function OvenSteamSketch({ className = "h-12 w-16" }) {
  const lines = [
    { d: "M12 36 C8 28 16 22 12 12 C10 8 13 5 15 4", delay: 0 },
    { d: "M28 38 C24 27 33 21 28 10 C26 6 29 3 31 2", delay: 0.22 },
    { d: "M44 35 C40 27 48 21 44 12 C42 8 45 5 47 4", delay: 0.44 },
  ];

  return (
    <svg
      viewBox="0 0 56 42"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {lines.map((line, i) => (
        <motion.path
          key={i}
          d={line.d}
          stroke="#FFF8EC"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0, y: 4 }}
          animate={{
            pathLength: [0, 1, 1],
            opacity: [0, 0.95, 0],
            y: [4, -4, -10],
          }}
          transition={{
            duration: 2.6,
            delay: line.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

/**
 * Animated hand-drawn underline swoosh for highlighting key bakery words.
 */
export function UnderlineSwooshSketch({ className = "w-full h-4", color = "#F97316" }) {
  return (
    <svg
      viewBox="0 0 220 20"
      className={className}
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M4 13 C55 4, 145 18, 216 8"
        stroke="#FDE68A"
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: false, amount: 0.8 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
      <motion.path
        d="M6 12 C62 3, 148 16, 214 7"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: false, amount: 0.8 }}
        transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
      />
    </svg>
  );
}

/**
 * Gentle animated curved crumb trail divider between sections.
 */
export function CrumbTrailDivider() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-2" aria-hidden="true">
      <svg viewBox="0 0 800 32" className="h-7 w-full" fill="none">
        <motion.path
          d="M12 18 Q 200 2, 400 18 T 788 15"
          stroke="#3A2418"
          strokeOpacity="0.22"
          strokeWidth="2.5"
          strokeDasharray="6 10"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
        {[120, 290, 460, 640].map((cx, i) => (
          <motion.circle
            key={cx}
            cx={cx}
            cy={i % 2 === 0 ? 11 : 21}
            r={3.5}
            fill={i % 2 === 0 ? "#F97316" : "#FACC15"}
            stroke="#3A2418"
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ delay: 0.25 + i * 0.15, type: "spring", stiffness: 280 }}
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * Multi-layer hand-drawn millet/grain stalk SVG animation matching the sketchy heart style.
 */
export function GrainStalkSketch({ className = "h-12 w-12" }) {
  const stalk = "M24 44 C23 32 24 20 26 6";
  const grains = [
    { d: "M24 34 C16 32 13 26 15 22 C19 24 22 28 24 34 Z", delay: 0.35 },
    { d: "M24 31 C32 29 35 23 33 19 C29 21 26 25 24 31 Z", delay: 0.45 },
    { d: "M25 23 C17 21 15 15 17 11 C21 13 23 17 25 23 Z", delay: 0.55 },
    { d: "M25 20 C33 18 35 12 33 8 C29 10 27 14 25 20 Z", delay: 0.65 },
  ];

  return (
    <motion.div
      initial={{ rotate: -14, scale: 0.86 }}
      whileInView={{ rotate: -6, scale: [0.92, 1.06, 1] }}
      viewport={{ once: false, amount: 0.7 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className={`relative shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full overflow-visible" fill="none">
        <motion.path
          d={stalk}
          stroke="#FDE68A"
          strokeWidth="5"
          strokeLinecap="round"
          transform="translate(-2.5, 2)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.7 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        />
        <motion.path
          d={stalk}
          stroke="#3A2418"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: false, amount: 0.7 }}
          transition={{ duration: 0.7, delay: 0.12, ease: "easeInOut" }}
        />
        {grains.map((grain, i) => (
          <motion.path
            key={i}
            d={grain.d}
            fill={i % 2 === 0 ? "#DCF5D5" : "#FDE68A"}
            stroke="#3A2418"
            strokeWidth="2.3"
            strokeLinejoin="round"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: [0, 1.18, 1], opacity: 1 }}
            viewport={{ once: false, amount: 0.7 }}
            transition={{ duration: 0.38, delay: grain.delay, ease: "easeOut" }}
            style={{ transformOrigin: "24px 26px" }}
          />
        ))}
        <motion.circle
          cx={26}
          cy={6}
          r={2.8}
          fill="#F97316"
          stroke="#3A2418"
          strokeWidth="1.8"
          initial={{ scale: 0 }}
          whileInView={{ scale: [0, 1.3, 1] }}
          viewport={{ once: false, amount: 0.7 }}
          transition={{ duration: 0.35, delay: 0.78 }}
        />
      </svg>
    </motion.div>
  );
}
