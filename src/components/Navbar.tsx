/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Cake } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenOrderModal: (treatId?: string) => void;
}

export default function Navbar({ onOpenOrderModal }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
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
    { name: 'Our Menu', href: '#menu' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of sticky navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-bakery-cream/90 backdrop-blur-md shadow-xs py-4 border-b border-bakery-gold/20'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex items-center space-x-2 group"
            >
              <div className="w-10 h-10 rounded-full bg-bakery-pink flex items-center justify-center text-bakery-gold border border-bakery-gold/20 group-hover:scale-105 transition-transform">
                <Cake className="w-5 h-5 text-bakery-gold" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-tighter leading-none italic text-bakery-charcoal group-hover:text-bakery-gold transition-colors">
                  Freshly Baked
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-bakery-gold ml-1 mt-0.5">
                  by Trisha
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-widest font-semibold">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-xs text-bakery-charcoal/85 hover:text-bakery-gold transition-colors relative group py-2"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-bakery-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <button
                onClick={() => onOpenOrderModal()}
                className="bg-bakery-gold hover:bg-bakery-charcoal text-white hover:text-bakery-cream font-sans text-xs uppercase tracking-widest rounded-full font-bold px-6 py-2.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                Order Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-bakery-charcoal hover:text-bakery-gold hover:bg-bakery-pink/50 transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-xs z-40 md:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-4/5 max-w-sm bg-bakery-cream shadow-2xl z-50 p-6 flex flex-col justify-between md:hidden border-l border-bakery-beige"
            >
              <div>
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-bakery-beige">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-bakery-pink flex items-center justify-center text-bakery-gold">
                      <Cake className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-serif text-lg tracking-tighter leading-none italic text-bakery-charcoal">
                        Freshly Baked
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-bakery-gold ml-0.5 mt-0.5">
                        by Trisha
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 rounded-full text-bakery-charcoal hover:text-bakery-gold hover:bg-bakery-pink/50 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="font-sans text-base font-medium text-bakery-charcoal hover:text-bakery-gold py-1.5 px-3 rounded-lg hover:bg-bakery-pink/30 transition-all"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-bakery-beige">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenOrderModal();
                  }}
                  className="w-full bg-bakery-gold text-white font-sans text-base font-semibold py-3 rounded-full text-center hover:bg-bakery-charcoal hover:text-bakery-cream transition-colors duration-300"
                >
                  Order Now
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
