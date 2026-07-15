/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, CheckCircle, Heart, Cake, Truck, Gift } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data';

const iconMap: Record<string, React.ComponentType<any>> = {
  Sparkles,
  CheckCircle,
  Heart,
  Cake,
  Truck,
  Gift,
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-20 sm:py-24 bg-white relative overflow-hidden"
    >
      {/* Soft background decor */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-bakery-pink/20 rounded-full blur-3xl -z-10 translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-bakery-gold block">
            The Artisanal Distinction
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-bakery-charcoal font-semibold tracking-tight">
            Why Choose Freshly Baked
          </h2>
          <div className="w-16 h-0.5 bg-bakery-gold mx-auto rounded-full" />
          <p className="font-sans text-base text-bakery-charcoal/70 leading-relaxed">
            We are dedicated to crafting more than just desserts—we create delicious memories with a commitment to pure luxury, handcrafting, and sensory bliss.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={item.title}
                className="bg-white/50 rounded-[40px] p-8 border border-bakery-gold/20 hover:border-bakery-gold/40 hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Icon Circle */}
                  <div className="w-12 h-12 rounded-2xl bg-bakery-pink flex items-center justify-center text-bakery-gold group-hover:scale-108 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 stroke-[1.5px]" />
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-bakery-charcoal group-hover:text-bakery-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="font-sans text-sm text-bakery-charcoal/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-bakery-pink/50 flex justify-end">
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-bakery-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Boutique Standard
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
