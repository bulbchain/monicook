import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function CookiesStepIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-7 w-7 text-[#6E2C0A] sm:h-8 sm:w-8"
      fill="none"
      aria-hidden="true"
    >
      {/* Back cookie */}
      <path
        d="M15.5 23.5 A8.5 8.5 0 1 1 21.8 10.6"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="11.5" cy="11.8" r="1.2" fill="currentColor" />
      <circle cx="15.8" cy="9.5" r="1.05" fill="currentColor" />
      <circle cx="10.2" cy="16.4" r="1.05" fill="currentColor" />
      {/* Front cookie */}
      <circle
        cx="21.5"
        cy="21.5"
        r="7.8"
        fill="#FDE9B6"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="18.8" cy="19.2" r="1.15" fill="currentColor" />
      <circle cx="24" cy="18.6" r="1" fill="currentColor" />
      <circle cx="21.4" cy="22.4" r="1.15" fill="currentColor" />
      <circle cx="18.2" cy="24.2" r="0.95" fill="currentColor" />
      <circle cx="24.5" cy="24" r="1.05" fill="currentColor" />
    </svg>
  );
}

function BoxStepIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-7 w-7 text-[#6E2C0A] sm:h-8 sm:w-8"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 6.5 L28.5 11.8 V24.2 L18 29.5 L7.5 24.2 V11.8 Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 11.8 L18 17 L28.5 11.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M18 17 V29.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M12.8 9.2 L23.3 14.4 V18.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TruckStepIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      className="h-7 w-7 text-[#6E2C0A] sm:h-8 sm:w-8"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="6.5"
        y="10.5"
        width="14.5"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M21 14 H26.2 L29.5 18.2 V23.5 H21 V14 Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M24 14 V18.2 H29.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle
        cx="11.5"
        cy="24.2"
        r="2.8"
        fill="#FDE9B6"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle
        cx="25"
        cy="24.2"
        r="2.8"
        fill="#FDE9B6"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M10.5 16.2 H17 M10.5 19.5 H14.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const STEPS = [
  { num: 1, line1: "Choose", line2: "Flavors", Icon: CookiesStepIcon },
  { num: 2, line1: "Customize", line2: "Box", Icon: BoxStepIcon },
  { num: 3, line1: "Place", line2: "Order", Icon: TruckStepIcon },
];

export default function BuildBoxSection() {
  return (
    <section className="mx-auto max-w-7xl px-3 py-10 sm:px-6 lg:px-8 lg:py-14">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-[26px] border border-[#3A2418]/10 bg-[#FFF5DF] shadow-[0_18px_42px_-20px_rgba(58,36,24,0.22)] sm:rounded-[32px]"
      >
        {/* Warm Yellow Wave Background */}
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] w-full sm:h-[60%] lg:h-[66%]"
          aria-hidden="true"
        >
          <path
            d="M0 78 C240 24, 520 26, 780 68 C1040 110, 1260 40, 1440 72 L1440 420 L0 420 Z"
            fill="#FFDD6B"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.08fr_0.92fr_1.06fr] lg:gap-4 xl:gap-6">
          {/* Left: Branded Open Monila's Cookies Box Image (cropped seamlessly from reference mockup) */}
          <div className="relative mx-auto w-full max-w-[440px] lg:mx-0 lg:max-w-none">
            <div className="box-edge-fade relative aspect-[640/513] w-full overflow-hidden">
              <img
                src="/assets/aistudio/Build_Your_Own_Cookie_Box_9f2e5fbf.png"
                alt="Open golden Monila's Cookies box filled with six freshly baked cookies"
                className="pointer-events-none absolute -left-[6.8%] -top-[32.8%] h-[168%] w-[285%] max-w-none select-none"
              />
            </div>
          </div>

          {/* Center: Title, Copy & CTA */}
          <div className="relative flex flex-col items-center px-5 text-center sm:px-8 lg:items-start lg:px-2 lg:py-10 lg:text-left">
            <div className="relative inline-block">
              <h2 className="text-[2rem] font-extrabold leading-[1.04] tracking-tight text-[#3B1B0A] sm:text-[2.45rem] xl:text-[2.75rem]">
                Build Your Own
                <span className="block text-[#F97316]">Cookie Box</span>
              </h2>

              {/* Tilted orange heart beside headline */}
              <svg
                viewBox="0 0 32 30"
                className="pointer-events-none absolute -right-8 -top-3 hidden h-7 w-7 rotate-12 sm:block lg:-right-9 lg:-top-4 lg:h-8 lg:w-8"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 26 C9.5 21.5 4 16 4 10.2 C4 6.2 7.2 3.8 11 4.8 C13 5.3 14.8 7 16 9 C17.2 7 19 5.3 21 4.8 C24.8 3.8 28 6.2 28 10.2 C28 16 22.5 21.5 16 26 Z"
                  stroke="#F97316"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="mt-3 max-w-[300px] text-sm font-medium leading-6 text-[#3B1B0A]/85 sm:text-[15.5px] sm:leading-6">
              Pick 4, 6 or 12 of your favorite flavors and create a box
              that&apos;s perfect for you!
            </p>

            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6"
            >
              <Link
                to="/box-builder"
                className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[#3B1B0A] px-7 py-3.5 text-sm font-bold text-[#FFF8EB] shadow-[0_10px_22px_-8px_rgba(59,27,10,0.45)] transition hover:bg-[#2A1205] sm:px-8 sm:text-[15px]"
              >
                <span>Start Building</span>
                <ArrowRight
                  size={18}
                  strokeWidth={2.5}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>

          {/* Right: 3-Step Cream Card */}
          <div className="px-4 pb-7 sm:px-8 lg:py-8 lg:pl-2 lg:pr-8">
            <div className="mx-auto max-w-[420px] rounded-[26px] border border-[#3A2418]/6 bg-[#FFFBF2] px-4 py-6 shadow-[0_16px_36px_-18px_rgba(58,36,24,0.20)] sm:px-7 sm:py-8 lg:max-w-none">
              <div className="relative grid grid-cols-3 items-start gap-2 sm:gap-3">
                {/* Connecting dotted orange line behind icon circles */}
                <div
                  className="pointer-events-none absolute left-[18%] right-[18%] top-6 border-t-[2.5px] border-dotted border-[#F97316]/65 sm:top-8"
                  aria-hidden="true"
                />

                {STEPS.map((step) => {
                  const Icon = step.Icon;
                  return (
                    <div
                      key={step.num}
                      className="relative z-10 flex flex-col items-center text-center"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FDE9B6] shadow-inner sm:h-16 sm:w-16">
                        <Icon />
                      </span>

                      <span className="mt-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#F97316] text-xs font-extrabold text-white shadow-sm sm:mt-3.5 sm:h-6 sm:w-6">
                        {step.num}
                      </span>

                      <p className="mt-2 text-xs font-extrabold leading-tight text-[#3B1B0A] sm:text-sm">
                        <span className="block">{step.line1}</span>
                        <span className="block">{step.line2}</span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
