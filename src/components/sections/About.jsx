import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { FaCode, FaDesktop, FaServer, FaDatabase } from 'react-icons/fa';

export function About() {
  const highlights = [
    { icon: <FaDesktop className="text-blue-500" size={24} />, title: 'Frontend Developer', desc: 'Building responsive, accessible architectures.' },
    { icon: <FaServer className="text-blue-500" size={24} />, title: 'Backend Solutions', desc: 'Scalable APIs and robust server logic.' },
    { icon: <FaDatabase className="text-blue-500" size={24} />, title: 'Database Design', desc: 'Efficient data modeling and querying.' },
    { icon: <FaCode className="text-blue-500" size={24} />, title: 'Clean Code', desc: 'Maintainable, readable, and tested.' },
  ];

  return (
    <Section id="about" title="About Me" subtitle="A brief introduction to who I am and what I do.">
      <div className="flex flex-col lg:flex-row gap-16 items-center">

        <div className="w-full lg:w-1/2 space-y-6">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-slate-800 dark:text-white"
          >
            I'm a passionate Full Stack Developer based in the United States.
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            With a strong foundation in computer science and extensive experience in web technologies, I love creating applications that are not just highly functional, but also visually stunning. My journey started with tweaking HTML templates and evolved into architecting full-fledged applications.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400 leading-relaxed"
          >
            When I'm not coding, I'm usually reading about the latest tech trends, contributing to open-source, or hiking trails on the weekends. I believe in continuous learning and always finding ways to optimize workflows.
          </motion.p>
        </div>

        <div className="w-full lg:w-1/2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-white dark:bg-slate-800/50 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">{item.title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </Section>
  );
}
