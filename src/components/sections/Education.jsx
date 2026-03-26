import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { FaGraduationCap, FaCalendar } from 'react-icons/fa';

export function Education() {
  const educationData = [
    {
      degree: 'Intermediate',
      institution: 'Viswasai junior college',
      year: '2021 - 2023',
      description: 'MPC'
    },
    {
      degree: 'Bachelor of Technology in Computer Science and Engineerin',
      institution: 'SKUCET',
      year: '2023 - 2027',
      description: 'Core focus on algorithms, data structures, and web technologies. Lead developer for the university coding club.'
    }
  ];

  return (
    <Section id="education" title="Education" subtitle="My academic journey and qualifications.">
      <div className="max-w-4xl mx-auto relative cursor-default">
        {/* Vertical Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-slate-700 transform md:-translate-x-1/2"></div>

        {educationData.map((item, index) => (
          <div key={index} className={`relative flex flex-col md:flex-row items-center mb-16 last:mb-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

            {/* Timeline Dot */}
            <div className="absolute left-8 md:left-1/2 w-12 h-12 bg-white dark:bg-slate-800 rounded-full border-4 border-blue-500 shadow-sm flex items-center justify-center transform -translate-x-1/2 z-10">
              <FaGraduationCap className="text-blue-500" size={20} />
            </div>

            {/* Content card */}
            <div className={`w-full md:w-1/2 pl-20 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 text-left md:text-right' : 'md:pl-16 text-left'}`}>
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-shadow relative group"
              >
                {/* Arrow pointing to timeline */}
                <div className={`hidden md:block absolute top-6 w-4 h-4 bg-white dark:bg-slate-800 border-t border-l border-gray-100 dark:border-slate-700 transform rotate-45 ${index % 2 === 0 ? '-right-2' : '-left-2'}`}></div>

                <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{item.degree}</h3>
                <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">{item.institution}</h4>
                <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-4 justify-start md:justify-end">
                  <FaCalendar size={16} />
                  <span>{item.year}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {item.description}
                </p>
              </motion.div>
            </div>

          </div>
        ))}
      </div>
    </Section>
  );
}
