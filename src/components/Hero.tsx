/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES } from '../data';

interface HeroProps {
  onOpenOrderModal: (treatId?: string) => void;
}

export default function Hero({ onOpenOrderModal }: HeroProps) {
  const handleScrollToMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const targetElement = document.querySelector('#menu');
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-bakery-pink/40 via-bakery-cream to-bakery-cream"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-bakery-pink/60 rounded-full blur-3xl -z-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-bakery-gold/5 rounded-full blur-3xl -z-10 -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content (Left) */}
          <div className="lg:col-span-6 space-y-8 z-10 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-white border border-bakery-gold/20 px-4 py-1.5 rounded-full shadow-xs"
            >
              <Sparkles className="w-4 h-4 text-bakery-gold" />
              <span className="text-xs uppercase tracking-wider font-semibold text-bakery-gold">
                Artisanal Home Bakery
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-serif text-5xl sm:text-6xl lg:text-7xl text-bakery-charcoal italic font-normal leading-[1.1] tracking-tight"
              >
                Freshly Baked <br />
                with Love, <span className="text-bakery-pink-dark">Crafted</span> for You.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-sans text-base sm:text-lg text-bakery-charcoal/80 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                From custom birthday cakes to delicate pastries, every treat is handcrafted in our home kitchen using only the finest organic ingredients and a pinch of passion.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => onOpenOrderModal()}
                className="w-full sm:w-auto bg-bakery-gold hover:bg-bakery-charcoal text-white hover:text-bakery-cream font-sans font-semibold px-8 py-4 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center space-x-2 group"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                href="#menu"
                onClick={handleScrollToMenu}
                className="w-full sm:w-auto bg-white hover:bg-bakery-pink/30 text-bakery-charcoal font-sans font-semibold px-8 py-4 rounded-full border border-bakery-pink hover:border-bakery-gold/40 shadow-xs hover:shadow-sm transition-all duration-300 text-center flex items-center justify-center"
              >
                View Our Menu
              </a>
            </motion.div>

            {/* Stats / Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="pt-6 border-t border-bakery-pink-dark/20 flex items-center justify-center lg:justify-start space-x-8 text-left"
            >
              <div>
                <span className="block text-2xl font-serif font-bold text-bakery-gold">100%</span>
                <span className="text-xs text-bakery-charcoal/75 tracking-wider uppercase font-medium">Bake-to-Order</span>
              </div>
              <div className="w-px h-8 bg-bakery-pink" />
              <div>
                <span className="block text-2xl font-serif font-bold text-bakery-gold">50+</span>
                <span className="text-xs text-bakery-charcoal/75 tracking-wider uppercase font-medium">Custom Designs</span>
              </div>
              <div className="w-px h-8 bg-bakery-pink" />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-bakery-pink flex items-center justify-center">
                  <Heart className="w-4 h-4 text-bakery-gold fill-bakery-gold" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-bakery-charcoal">Made by Trisha</span>
                  <span className="text-[10px] text-bakery-charcoal/75 tracking-wider uppercase font-medium">With Pure Passion</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Image (Right) */}
          <div className="lg:col-span-6 z-10 w-full relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative w-full max-w-lg lg:max-w-none aspect-[4/3] sm:aspect-[16:10] lg:aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl border-4 border-white"
            >
              <img
                src={IMAGES.hero}
                alt="Freshly Baked by Trisha Premium Cake Display"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Inner floating tag */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-xs p-4 rounded-2xl shadow-lg border border-bakery-pink flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-bakery-pink flex items-center justify-center text-bakery-gold font-serif font-bold text-lg">
                  T
                </div>
                <div>
                  <span className="block text-xs font-semibold text-bakery-charcoal">Trisha’s Signature Selection</span>
                  <span className="block text-[10px] text-bakery-gold font-medium uppercase tracking-wider">Premium Patisserie</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
