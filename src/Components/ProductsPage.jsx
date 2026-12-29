import { useState } from "react";
import Navbar from "./Navbar";
import { motion } from 'framer-motion';
import ScrollReveal from "./ScrollReveal";
import GlassCard from "./GlassCard";
export default function ProductsPage() {

    const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

 const [selectedCategory, setSelectedCategory] = useState('all');

   const products = [
    { id: 1, name: 'Teddy Bear Pro', price: '$29.99', category: 'plush', color: 'from-pink-300 to-rose-400' },
    { id: 2, name: 'Giant Building Blocks', price: '$49.99', category: 'construction', color: 'from-yellow-300 to-orange-400' },
    { id: 3, name: 'Smart Robot', price: '$79.99', category: 'tech', color: 'from-cyan-300 to-blue-400' },
    { id: 4, name: 'Action Figure Set', price: '$39.99', category: 'action', color: 'from-purple-300 to-indigo-400' },
    { id: 5, name: 'Puzzle Master 3D', price: '$34.99', category: 'puzzle', color: 'from-emerald-300 to-green-400' },
    { id: 6, name: 'Plush Unicorn', price: '$24.99', category: 'plush', color: 'from-pink-300 to-violet-400' },
    { id: 7, name: 'Building Blocks Deluxe', price: '$59.99', category: 'construction', color: 'from-orange-300 to-red-400' },
    { id: 8, name: 'Racing Drone', price: '$89.99', category: 'tech', color: 'from-blue-300 to-cyan-400' },
  ];

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'plush', label: 'Plush Toys' },
    { id: 'construction', label: 'Construction' },
    { id: 'action', label: 'Action Figures' },
    { id: 'puzzle', label: 'Puzzles' },
    { id: 'tech', label: 'Tech Toys' },
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

    return (
    <main className="min-h-screen overflow-x-hidden">
        <Navbar />
             <section className="min-h-96 flex items-center justify-center pt-32 px-4">
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl font-bold text-balance">
            Our <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Product Collection
            </span>
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Explore our diverse range of premium toys for all ages
          </p>
        </motion.div>
      </section>

      
      {/* Filters */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {categories.map((cat) => (
                <motion.button
                  key={cat.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    selectedCategory === cat.id
                      ? 'glass-md bg-blue-400 text-white'
                      : 'glass text-foreground hover:bg-white/50'
                  }`}
                >
                  {cat.label}
                </motion.button>
              ))}
            </div>
          </ScrollReveal>

          {/* Products Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            key={selectedCategory}
          >
            {filteredProducts.map((product, index) => (
              <motion.div key={product.id} variants={itemVariants}>
                <GlassCard
                  size="md"
                  delay={index * 0.05}
                  className="p-6 h-full flex flex-col group cursor-pointer"
                >
                  <motion.div
                    className={`h-48 bg-gradient-to-br ${product.color} rounded-2xl mb-4 relative overflow-hidden`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </motion.div>

                  <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-blue-400 transition-colors">
                    {product.name}
                  </h3>

                  <div className="flex-grow" />

                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      {product.price}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 text-white"
                    >
                      +
                    </motion.button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      
      {/* Featured Brands */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-center mb-12">
              Trusted <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Brands</span>
            </h2>
          </ScrollReveal>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-5 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {['LEGO', 'Hasbro', 'Mattel', 'Bandai', 'MelissaDog'].map((brand, index) => (
              <motion.div key={index} variants={itemVariants}>
                <GlassCard className="p-6 text-center h-24 flex items-center justify-center">
                  <span className="font-bold text-foreground">{brand}</span>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      
      {/* Newsletter */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="glass-lg p-12 rounded-3xl text-center space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold">Subscribe for Deals</h2>
            <p className="text-foreground/70">Get exclusive offers and new product launches</p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-grow px-4 py-3 rounded-full glass-sm border border-white/20 focus:outline-none focus:border-blue-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-blue-400 to-cyan-400 text-white font-bold rounded-full"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>

    );
}