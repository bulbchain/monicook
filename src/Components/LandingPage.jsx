import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Hero from "./Hero";
import PopularFlavors from "./PopularFlavors";
import RawFlavor from "./RawFlavor";
import MilletCookies from "./MilletCookies";
import ZigzagHoney from "./ZigzagHoney";
import ExoticFlavor from "./ExoticFlavor";
import Memories from "./Memories";
import ReviewsMarquee from "./ReviewsMarquee";
import ColdCreamy from "./ColdCreamy";
import { CrumbTrailDivider, CookieSketch } from "./CookieSketches";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF8EB]">
      <Hero />
      <PopularFlavors />
      <RawFlavor />
      <MilletCookies />
      <ZigzagHoney />

      {/* Build-a-Box Promo Band */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] border-[3px] border-[#3A2418] bg-[#FACC15] p-6 shadow-[7px_7px_0_#3A2418] sm:p-10 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <CookieSketch className="hidden h-14 w-14 sm:block" />
            <div>
              <h2 className="text-2xl font-bold text-[#3A2418] sm:text-3xl">
                Build Your Own Cookie Box
              </h2>
              <p className="mt-1 max-w-lg text-sm font-medium text-[#3A2418]/85 sm:text-base">
                Pick 4, 6, or 12 warm-baked flavors, tuck in a gift note, and
                save up to 20% automatically.
              </p>
            </div>
          </div>

          <Link
            to="/box-builder"
            className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-[#3A2418] bg-[#3A2418] px-6 py-3 text-sm font-bold text-[#FFF8EB] shadow-[4px_4px_0_rgba(58,36,24,0.3)] transition hover:-translate-y-0.5 hover:bg-[#F97316]"
          >
            Start Building
            <ChevronRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      <ExoticFlavor />
      <CrumbTrailDivider />
      <Memories />
      <ReviewsMarquee />
      <ColdCreamy />

      {/* Warm Bakery Stats Strip */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="rounded-[28px] border-[3px] border-[#3A2418] bg-white p-8 shadow-[7px_7px_0_#3A2418] sm:p-10"
        >
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {[
              { number: "2,400+", label: "Verified Orders" },
              { number: "4.9 / 5", label: "Average Rating" },
              { number: "16", label: "Signature Flavors" },
              { number: "100%", label: "Baked After Order" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-['Luckiest_Guy'] text-3xl tracking-wide text-[#F97316] tabular-nums sm:text-4xl">
                  {stat.number}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#5E4B3E]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}