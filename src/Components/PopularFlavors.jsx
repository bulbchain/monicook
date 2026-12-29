import { ChevronRight } from "lucide-react";
import FlavorCard from "./FlavorCard";
import { CookieSketch, HeartCookieSketch } from "./CookieSketches";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { flavors } from "../data/flavors";

export default function PopularFlavors() {
  const popularCookies = flavors.slice(0, 6);

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:px-8 lg:py-20"
    >
      <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <CookieSketch className="h-12 w-12 sm:h-14 sm:w-14" />
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#2D1C14] sm:text-3xl md:text-4xl">
              Popular Baked Cookies
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#6B5A4D]">
              Fan-favorite thick chunks · Warmed to order
            </p>
          </div>
          <HeartCookieSketch className="hidden h-9 w-9 sm:block" />
        </div>

        <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
          <Link
            to="/flavors"
            className="group inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border-[3px] border-[#3A2418] bg-white px-5 py-2.5 text-sm font-bold text-[#3A2418] shadow-[4px_4px_0_#3A2418] transition-all hover:bg-[#FACC15]"
          >
            View All Cookies
            <ChevronRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
        {popularCookies.map((flavor) => (
          <FlavorCard key={flavor.id} flavor={flavor} />
        ))}
      </div>
    </motion.section>
  );
}
