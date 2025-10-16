import React from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  onStart?: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <section className="relative z-10 mt-28 flex flex-col items-center text-center px-4">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary-300 via-cyan-300 to-fuchsia-300"
      >
        Immersive 3D Portfolio
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-4 max-w-2xl text-base sm:text-lg text-white/70"
      >
        Futuristic design, cinematic lighting, and AI-inspired motion. Explore projects in a living interface.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex items-center gap-3"
      >
        <button onClick={onStart} className="px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-500 shadow-glow transition-all">
          Enter Experience
        </button>
        <a href="#projects" className="px-6 py-3 rounded-xl glass hover:shadow-glow transition-all">View Projects</a>
      </motion.div>
    </section>
  );
};

export default Hero;


