
import React, { useState, Suspense, lazy } from 'react';
import Navigation from './components/Navigation';
// FIX: SectionId is exported from types.ts, not constants.tsx
import { SECTIONS } from './constants';
import type { SectionId } from './types';
import { AnimatePresence, motion } from 'framer-motion';
import BackgroundFX from './components/BackgroundFX';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

const Scene = lazy(() => import('./components/Scene'));

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SECTIONS[0].id);
  const [isIntroVisible, setIntroVisible] = useState(true);

  const handleStart = () => {
    setIntroVisible(false);
  };

  return (
    <main className="relative w-screen h-screen bg-gray-900 text-white overflow-hidden">
      <BackgroundFX />
      <Navbar onNavClick={(id) => setActiveSection(id as SectionId)} />

      <AnimatePresence>
        {isIntroVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-center"
            >
              <Hero onStart={handleStart} />
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStart}
                className="hidden px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-lg transition-all"
              >
                Enter
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center">
            <p className="text-2xl animate-pulse">Loading Magical UI...</p>
        </div>
      }>
        <Scene activeSection={activeSection} />
      </Suspense>

      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />

    
    </main>
  );
};

export default App;