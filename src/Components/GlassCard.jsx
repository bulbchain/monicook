'use client';

import { motion } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

export default function GlassCard({ 
  children, 
  className = '', 
  delay = 0,
  hover = true,
  size = 'md' 
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const sizeClasses = {
    sm: 'glass-sm',
    md: 'glass',
    lg: 'glass-lg',
  };

  return (
    <motion.div
      ref={ref}
      className={`${sizeClasses[size]} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay }}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
    >
      {children}
    </motion.div>
  );
}
