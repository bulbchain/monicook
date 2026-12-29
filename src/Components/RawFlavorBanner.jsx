import { motion } from "framer-motion";
import strawberry from "../assets/flavor-1.png";
import users from "../assets/flavor-1.png";
export default function RawFlavorBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mx-auto mt-20 max-w-7xl border-y-2 border-black"
    >
      <div className="grid grid-cols-1 md:grid-cols-3">

        {/* Left */}
        <div className="flex items-center justify-center border-b-2 border-black p-8 md:border-b-0 md:border-r-2">

          <h2 className="text-center text-3xl font-black uppercase leading-tight">
            Types Of
            <br />
            Raw Flavor
          </h2>

        </div>

        {/* Center */}
        <div className="flex flex-col items-center justify-center border-b-2 border-black p-8 md:border-b-0 md:border-r-2">

          <motion.img
            whileHover={{
              rotate: [-4, 4, -4],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            src={strawberry}
            className="mb-4 w-20"
            alt=""
          />

          <p className="max-w-xs text-center text-sm leading-7">
            We improve flavor consistency, boost and
            balance taste profiles, and increase the
            perception of creamy mouthfeel.
          </p>

        </div>

        {/* Right */}
        <div className="flex items-center justify-center gap-5 p-8">

          <img
            src={users}
            className="w-24"
            alt=""
          />

          <div>

            <h3 className="text-4xl font-black">
              1800+
            </h3>

            <p className="font-semibold uppercase tracking-wide">
              Customer
              <br />
              Reviews
            </p>

          </div>

        </div>

      </div>
    </motion.section>
  );
}