import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { FaGithub } from 'react-icons/fa';

export function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack, responsive e-commerce web application with real-time inventory management, Stripe payment processing, and an admin dashboard.',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      github: '#',
      live: '#'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management tool features real-time updates via WebSockets, kanban boards, and progress tracking visualizations.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      tech: ['Next.js', 'TypeScript', 'Tailwind', 'PostgreSQL'],
      github: '#',
      live: '#'
    },
    {
      title: 'AI Image Generator',
      description: 'A polished interface powered by OpenAI\'s DALL-E model. Features user authentication, image gallery saving, and varying style selections.',
      image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800',
      tech: ['Vue.js', 'Express', 'OpenAI API', 'Tailwind CSS'],
      github: '#',
      live: '#'
    }
  ];

  return (
    <Section id="projects" title="Featured Projects" subtitle="Some of the recent work I've done." className="bg-gray-50 dark:bg-slate-900/50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 cursor-default">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-slate-700 flex flex-col"
          >
            <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-slate-700">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                <a href={project.github} className="p-3 bg-white text-slate-900 rounded-full hover:bg-blue-600 hover:text-white transition-colors" title="View Source">
                  <FaGithub size={20} />
                </a>
                <a href={project.live} className="p-3 bg-white text-slate-900 rounded-full hover:bg-blue-600 hover:text-white transition-colors" title="View Live Site">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
              </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{project.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech, techIndex) => (
                  <span key={techIndex} className="px-3 py-1 bg-blue-50 dark:bg-slate-700 text-blue-600 dark:text-blue-300 text-xs font-semibold rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
