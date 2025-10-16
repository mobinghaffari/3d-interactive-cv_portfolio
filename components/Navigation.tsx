
import React from 'react';
import { SECTIONS } from '../constants';
import type { SectionId } from '../types';
import { motion } from 'framer-motion';

interface NavigationProps {
  activeSection: SectionId;
  setActiveSection: (section: SectionId) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeSection, setActiveSection }) => {
  return (
    <motion.nav 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-4 z-20 w-full px-2 py-2 liquid-glass rounded-full shadow-lg mx-auto"
    >
      <ul className="flex items-center gap-2 overflow-x-auto whitespace-nowrap no-scrollbar">
        {SECTIONS.map((section) => (
          <li key={section.id} className="shrink-0">
            <button
              aria-label={section.title}
              onClick={() => setActiveSection(section.id)}
              className="relative px-4 py-2 text-sm font-medium text-gray-200 hover:text-white transition-all duration-300 focus:outline-none rounded-full hover:shadow-glow"
            >
              {activeSection === section.id && (
                <motion.div
                  layoutId="active-nav-item"
                  className="absolute inset-0 bg-indigo-600/80 rounded-full"
                  style={{ borderRadius: 9999 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{section.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Navigation;
