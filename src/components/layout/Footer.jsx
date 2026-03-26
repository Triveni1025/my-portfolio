import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-slate-900/50 py-12 border-t border-gray-200 dark:border-slate-800 transition-colors">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="flex flex-col items-center justify-between space-y-6 md:flex-row md:space-y-0">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold tracking-tighter text-blue-600 dark:text-blue-400 mb-2">Portfolio.</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              &copy; {currentYear} John Doe. All rights reserved.
            </p>
          </div>

          <div className="flex space-x-6">
            <a href="https://github.com/Triveni1025" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <span className="sr-only">GitHub</span>
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/triveni-sriyapureddy-011228382?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <span className="sr-only">Twitter</span>
              <FaTwitter size={20} />
            </a>
            <a href="srtriveni684@gmail.com" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              <span className="sr-only">Email</span>
              <FaEnvelope size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
