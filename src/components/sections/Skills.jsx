import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section';

export function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React.js / Next.js', level: 90 },
        { name: 'JavaScript / TypeScript', level: 85 },
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Framer Motion', level: 70 },
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js / Express', level: 80 },
        { name: 'Python / Django', level: 75 },
        { name: 'MongoDB / PostgreSQL', level: 75 },
        { name: 'RESTful APIs / GraphQL', level: 80 },
      ]
    },
    {
      title: 'Tools & Other',
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'Docker / CI/CD', level: 65 },
        { name: 'Figma / UI Design', level: 75 },
        { name: 'AWS Basics', level: 60 },
      ]
    }
  ];

  return (
    <Section id="skills" title="My Skills" subtitle="Technologies and languages I work with every day." className="bg-gray-50 dark:bg-slate-900/50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={catIndex}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.1 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-gray-100 dark:border-slate-700 shadow-sm"
          >
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 pb-4 border-b border-gray-100 dark:border-slate-700">
              {category.title}
            </h3>
            
            <div className="space-y-6">
              {category.skills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                    <motion.div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2.5 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
