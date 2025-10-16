import React from 'react';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  onNavClick?: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  return (
    <header className="absolute top-0 left-0 right-0 z-20">
      <nav className="mx-auto mt-4 w-[min(1100px,92%)] glass rounded-2xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary-400 to-fuchsia-500 neon" />
          <span className="text-sm sm:text-base font-semibold tracking-tight text-white/90">Futuristic Portfolio</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => onNavClick?.('about')} className="hidden md:inline-flex text-sm px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors">About</button>
          <button onClick={() => onNavClick?.('projects')} className="hidden md:inline-flex text-sm px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors">Projects</button>
          <button onClick={() => onNavClick?.('contact')} className="hidden md:inline-flex text-sm px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors">Contact</button>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;


