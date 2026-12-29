import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { flavors } from "../data/flavors";

const featuredRow = flavors.slice(0, 5);

export default function ColdCreamy() {
  return (
    <section className="relative overflow-hidden bg-[#FFF8EB] py-12 md:py-16">
      <div className="flex justify-center px-4">
        <motion.h2
          initial={{ opacity: 0, scale: 0.94, y: 28 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="cold-title text-center text-[clamp(2.4rem,8.5vw,8rem)] leading-none md:whitespace-nowrap"
        >
          Warm Gooey Crunchy
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15, duration: 0.65 }}
        className="relative mx-auto -mt-3 flex max-w-6xl items-end justify-center gap-3 px-4 sm:-mt-5 sm:gap-5 md:-mt-8 md:gap-6"
      >
        {featuredRow.map((cookie, index) => (
          <Link
            key={cookie.id}
            to={`/flavors/${cookie.slug}`}
            className="block w-16 sm:w-24 md:w-32 lg:w-40"
          >
            <motion.div
              whileHover={{
                y: -12,
                rotate: index % 2 === 0 ? -5 : 5,
                scale: 1.05,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 16 }}
              className="aspect-square overflow-hidden rounded-full border-[3px] border-[#3A2418] bg-white shadow-[5px_5px_0_#3A2418]"
            >
              <img
                src={cookie.image}
                alt={cookie.name}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </section>
  );
}