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
              { number: "12K+", label: "Happy Cookie Lovers" },
              { number: "48 hrs", label: "Cold Dough Rest" },
              { number: "16", label: "Signature Flavors" },
              { number: "100%", label: "Real Brown Butter" },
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

      {/* Footer */}
      <footer className="mt-10 border-t-[3px] border-[#3A2418] bg-[#3A2418] px-4 py-12 text-[#FFF8EB] sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <p className="font-['Luckiest_Guy'] text-2xl tracking-wider text-[#FACC15]">
                Monila&apos;s Cookies
              </p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-[#FFF8EB]/75">
                Small-batch cookie house baking thick, gooey happiness fresh
                every morning.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#FACC15]">Shop</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#FFF8EB]/80">
                <li>
                  <Link to="/flavors" className="hover:text-white">
                    All Cookies
                  </Link>
                </li>
                <li>
                  <Link to="/box-builder" className="hover:text-white">
                    Build a Box
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="hover:text-white">
                    Your Cart
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#FACC15]">Favorites</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#FFF8EB]/80">
                <li>
                  <Link
                    to="/flavors/sea-salt-choc-chunk"
                    className="hover:text-white"
                  >
                    Sea Salt Chonk
                  </Link>
                </li>
                <li>
                  <Link
                    to="/flavors/biscoff-caramel-core"
                    className="hover:text-white"
                  >
                    Biscoff Caramel
                  </Link>
                </li>
                <li>
                  <Link
                    to="/flavors/pistachio-matcha-swirl"
                    className="hover:text-white"
                  >
                    Pistachio Matcha
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#FACC15]">Bakehouse</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#FFF8EB]/80">
                <li>Daily · 9:00 AM – 10:30 PM</li>
                <li>Free delivery above ₹999</li>
                <li>Order directly on WhatsApp</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-[#FFF8EB]/15 pt-6 text-center text-xs text-[#FFF8EB]/60">
            &copy; {new Date().getFullYear()} Monila&apos;s Cookies. All
            rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}