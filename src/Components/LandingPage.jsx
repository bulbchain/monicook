import { motion } from "framer-motion";
import Hero from "./Hero";
import BiscuitShowcase from "./BiscuitShowcase";
import PopularFlavors from "./PopularFlavors";
import RawFlavor from "./RawFlavor";
import MilletCookies from "./MilletCookies";
import ZigzagHoney from "./ZigzagHoney";
import BuildBoxSection from "./BuildBoxSection";
import ExoticFlavor from "./ExoticFlavor";
import Memories from "./Memories";
import ReviewsMarquee from "./ReviewsMarquee";
import ColdCreamy from "./ColdCreamy";
import { CrumbTrailDivider } from "./CookieSketches";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FFF8EB]">
      <Hero />
      <BiscuitShowcase />
      <PopularFlavors />
      <RawFlavor />
      <MilletCookies />
      <ZigzagHoney />
      <BuildBoxSection />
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
              { number: "33", label: "Biscuits & Cookies" },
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