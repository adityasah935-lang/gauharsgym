import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Dumbbell, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

interface NavbarProps {
  onOpenEnquiry: (interest?: string) => void;
}

const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'dark-glass border-b border-[#FF6321]/20 py-3 shadow-2xl backdrop-blur-md'
          : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center space-x-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6321] to-amber-600 flex items-center justify-center text-white shadow-lg orange-glow-sm group-hover:scale-105 transition-transform">
            <Dumbbell className="w-6 h-6 transform -rotate-45" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-white uppercase group-hover:text-[#FF6321] transition-colors">
              GAUHARS
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-[#FF6321] uppercase -mt-1">
              GYM & FITNESS CENTRE
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-sm font-medium text-zinc-300 hover:text-[#FF6321] uppercase tracking-wider transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FF6321] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Quick Call */}
        <div className="hidden lg:flex items-center space-x-4">
          <a
            href={`tel:${BUSINESS_INFO.phone}`}
            className="flex items-center space-x-2 text-xs font-semibold text-zinc-400 hover:text-white transition-colors py-2 px-3 rounded-lg hover:bg-zinc-800/50"
          >
            <Phone className="w-3.5 h-3.5 text-[#FF6321]" />
            <span>{BUSINESS_INFO.phone}</span>
          </a>

          <button
            onClick={() => onOpenEnquiry('Membership')}
            className="bg-gradient-to-r from-[#FF6321] via-amber-600 to-[#FF6321] hover:brightness-110 text-white font-display font-semibold text-sm uppercase tracking-wider py-2.5 px-5 rounded-xl shadow-md orange-glow-sm active:scale-95 transition-all cursor-pointer"
          >
            JOIN THE GYM
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center space-x-3">
          <button
            onClick={() => onOpenEnquiry('Membership')}
            className="bg-[#FF6321] text-white font-display font-semibold text-xs uppercase px-3 py-1.5 rounded-lg shadow-sm"
          >
            JOIN
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#FF6321]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_CINEMATIC }}
            className="md:hidden dark-glass border-b border-zinc-800 overflow-hidden"
          >
            <div className="px-6 pt-4 pb-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="block text-base font-display font-semibold uppercase tracking-wider text-zinc-200 hover:text-[#FF6321] py-2 border-b border-zinc-800/60"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-2 flex flex-col space-y-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#FF6321]" />
                  <span>Call Us: {BUSINESS_INFO.phone}</span>
                </a>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEnquiry('Membership');
                  }}
                  className="w-full bg-gradient-to-r from-[#FF6321] to-amber-600 text-white font-display font-bold text-base uppercase py-3 rounded-xl shadow-lg orange-glow text-center"
                >
                  JOIN THE GYM
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

