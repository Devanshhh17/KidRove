import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Workshops', href: '#workshops' },
    { name: 'Courses', href: '#courses' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-[#000000]/75 backdrop-blur-xl border-b border-white/5 py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center shadow-sm group-hover:border-white/20 transition-all duration-300">
            <Cpu className="w-4 h-4 text-white stroke-[1.5]" />
          </div>
          <span className="font-semibold text-lg tracking-wider text-white">
            KID<span className="text-zinc-400 font-light">ROVE</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-zinc-400 hover:text-white font-normal tracking-wide text-sm transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Enroll Button - Apple primary style */}
        <div className="hidden md:block">
          <a
            href="#enroll"
            className="px-5 py-2 rounded-full bg-white text-black font-medium text-xs hover:bg-zinc-200 hover:scale-105 active:scale-95 transition-all duration-300 shadow-apple-button"
          >
            Enroll Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden w-full bg-black/95 backdrop-blur-2xl border-b border-white/5 absolute top-full left-0 z-40 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-300 hover:text-white text-base font-normal transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#enroll"
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 rounded-full bg-white text-black font-semibold text-center text-sm hover:bg-zinc-200 transition-all shadow-apple-button"
              >
                Enroll Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
