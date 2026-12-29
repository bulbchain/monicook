'use client'

import { motion } from "framer-motion"
import { useState } from "react"

const categories = [
  {
    id: 1,
    name: "Premium Dolls",
    image:
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&h=500&fit=crop",
    color: "from-pink-500 to-purple-500",
  },
  {
    id: 2,
    name: "Soft Toys",
    image:
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400&h=500&fit=crop",
    color: "from-orange-400 to-red-500",
  },
  {
    id: 3,
    name: "Trending At Store",
    image:
      "https://images.unsplash.com/photo-1585399866732-e37ff34e7ecc?w=400&h=500&fit=crop",
    color: "from-yellow-400 to-orange-500",
  },
  {
    id: 4,
    name: "Outdoor Toys",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=500&fit=crop",
    color: "from-green-400 to-emerald-500",
  },
]

export default function ShopByCategory() {
  const [hovered, setHovered] = useState(null)

  return (
    <section className="py-16 overflow-hidden">

      <h2 className="text-5xl font-bold text-center mb-12">
        SHOP BY CATEGORY
      </h2>

      {/* Marquee container */}
      <div
        className="relative w-full overflow-hidden"
        style={{ perspective: "1200px" }}
      >

        <motion.div
          className="flex gap-10 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
        >

{[...categories, ...categories].map((cat, i) => {

  const total = categories.length * 2
  const center = total / 2

  // distance from center
  const offset = i - center

  // control curve strength
  const rotateY = offset * -6

  return (
    <motion.div
      key={i}
      className="relative w-[260px] h-[420px] rounded-[28px] overflow-hidden cursor-pointer"
      style={{
        transformStyle: "preserve-3d"
      }}
      initial={{ rotateY }}
      animate={{ rotateY: hovered === i ? 0 : rotateY }}
      whileHover={{
        rotateY: 0,
        y: -12,
        scale: 1.05
      }}
      transition={{ type: "spring", stiffness: 200 }}
      onMouseEnter={() => setHovered(i)}
      onMouseLeave={() => setHovered(null)}
    >

      <img
        src={cat.image}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />

      <div
        className={`absolute bottom-0 w-full py-4 text-center text-white font-bold text-lg uppercase bg-gradient-to-r ${cat.color}`}
      >
        {cat.name}
      </div>

    </motion.div>
  )
})}

        </motion.div>

      </div>
    </section>
  )
}