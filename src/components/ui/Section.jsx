import React from 'react';
import { motion } from 'framer-motion';

export function Section({ id, className = '', children, title, subtitle }) {
  return (
    <section id={id} className={`py-20 md:py-32 ${className}`}>
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        {(title || subtitle) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            {title && <h2 className="text-3xl md:text-5xl font-bold mb-4">{title}</h2>}
            {subtitle && <p className="text-gray-500 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">{subtitle}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
