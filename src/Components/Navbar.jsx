import { motion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isHover, setIsHover] = useState(null);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <motion.nav
      className="top-0 w-full z-50 mx-auto 
             rounded-xl border border-white/20 
             bg-white/10 backdrop-blur-md shadow-lg"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/">
              Bakenzo
            </Link>
          </motion.div>

          <div className="flex gap-8 items-center">
            {navItems.map((item) => (
              <motion.div
                key={item.name}
                onMouseEnter={() => setIsHover(item.name)}
                onMouseLeave={() => setIsHover(null)}
                className="relative"
              >
                <Link
                  to={item.href}
                  className="text-foreground font-medium transition-colors"
                >
                  {item.name}
                </Link>
                {isHover === item.name && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400"
                    layoutId="underline"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.div>
            ))}
          </div>

          <motion.button
            className="glass-sm px-6 py-2 text-foreground font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}
