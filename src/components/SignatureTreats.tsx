/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowUpRight, DollarSign } from 'lucide-react';
import { SIGNATURE_TREATS } from '../data';
import { Treat } from '../types';

interface SignatureTreatsProps {
  onSelectTreat: (treat: Treat) => void;
}

export default function SignatureTreats({ onSelectTreat }: SignatureTreatsProps) {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Cakes', 'Cupcakes', 'Brownies', 'Cookies', 'Pastries', 'Dessert Boxes'];

  const filteredTreats = activeTab === 'All'
    ? SIGNATURE_TREATS
    : SIGNATURE_TREATS.filter(treat => treat.category === activeTab);

  return (
    <section
      id="menu"
      className="py-20 sm:py-24 bg-bakery-cream/30 border-y border-bakery-beige/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-bakery-gold block">
            Handcrafted Menu Selection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-bakery-charcoal font-semibold tracking-tight">
            Our Signature Treats
          </h2>
          <div className="w-16 h-0.5 bg-bakery-gold mx-auto rounded-full" />
          <p className="font-sans text-base text-bakery-charcoal/70 leading-relaxed">
            Every bite is tailored to bring absolute joy. Explore our handcrafted selection of luxurious custom celebration cakes, signature cupcakes, chocolate fudge brownies, and gourmet sweet boxes.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-full font-sans text-sm font-semibold tracking-wide transition-all duration-300 relative ${
                activeTab === cat
                  ? 'text-white'
                  : 'text-bakery-charcoal/75 hover:text-bakery-gold hover:bg-bakery-pink/40'
              }`}
            >
              {activeTab === cat && (
                <motion.div
                  layoutId="activeMenuTab"
                  transition={{ type: 'spring', duration: 0.5 }}
                  className="absolute inset-0 bg-bakery-gold rounded-full -z-10"
                />
              )}
              {cat}
            </button>
          ))}
        </div>

        {/* Treats Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredTreats.map((treat) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={treat.id}
                className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-md border-2 border-bakery-pink hover:border-bakery-gold/30 flex flex-col justify-between group transition-all duration-300 h-full"
              >
                {/* Image Section */}
                <div className="relative aspect-[4/3] overflow-hidden bg-bakery-cream">
                  <img
                    src={treat.image}
                    alt={treat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Banners */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="bg-white/90 backdrop-blur-xs px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase text-bakery-charcoal shadow-xs border border-bakery-pink">
                      {treat.category}
                    </span>
                    {treat.popular && (
                      <span className="bg-bakery-pink text-bakery-gold-light border border-bakery-gold/25 text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full flex items-center space-x-1 shadow-xs">
                        <Sparkles className="w-3.5 h-3.5 text-bakery-gold" />
                        <span className="text-bakery-gold">Popular Choice</span>
                      </span>
                    )}
                  </div>

                  {/* Starting Price Overlay */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-xs text-bakery-charcoal py-1.5 px-4 rounded-full flex items-center shadow-sm border border-bakery-pink font-sans font-bold text-xs">
                    <span className="text-bakery-gold font-serif italic font-normal mr-1">from</span>
                    <span className="text-bakery-charcoal">${treat.startingPrice}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="font-serif text-xl sm:text-2xl text-bakery-charcoal font-semibold tracking-wide group-hover:text-bakery-gold transition-colors duration-300">
                      {treat.name}
                    </h3>
                    <p className="font-sans text-sm text-bakery-charcoal/70 leading-relaxed">
                      {treat.description}
                    </p>

                    {/* Flavors list tag snippet */}
                    {treat.flavors && (
                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {treat.flavors.slice(0, 3).map((f) => (
                          <span key={f} className="text-[10px] bg-bakery-pink/40 border border-bakery-gold/10 rounded-md py-0.5 px-2 text-bakery-charcoal/75 font-medium">
                            {f}
                          </span>
                        ))}
                        {treat.flavors.length > 3 && (
                          <span className="text-[10px] bg-bakery-beige/40 rounded-md py-0.5 px-2 text-bakery-charcoal/60 font-medium">
                            +{treat.flavors.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Button Action */}
                  <div className="pt-6 mt-6 border-t border-bakery-beige/50 flex items-center justify-between">
                    <span className="text-xs text-bakery-charcoal/65 font-medium">Bake time: 2-3 days</span>
                    <button
                      onClick={() => onSelectTreat(treat)}
                      className="bg-bakery-pink hover:bg-bakery-gold border border-bakery-gold/20 text-bakery-gold hover:text-white font-sans text-xs font-bold px-5 py-2.5 rounded-full transition-all duration-300 flex items-center space-x-1.5 shadow-2xs hover:shadow-sm"
                    >
                      <span>Customize & Order</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
