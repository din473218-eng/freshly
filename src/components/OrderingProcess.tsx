/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Calendar, CheckSquare, MessageCircle, Truck } from 'lucide-react';
import { motion } from 'motion/react';
import { ORDERING_PROCESS } from '../data';

const stepIcons = [CheckSquare, Calendar, MessageCircle, Truck];

export default function OrderingProcess() {
  return (
    <section
      id="process"
      className="py-20 sm:py-24 bg-bakery-cream/20 border-y border-bakery-beige/50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-bakery-gold block">
            How it Works
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-bakery-charcoal font-semibold tracking-tight">
            The Ordering Process
          </h2>
          <div className="w-16 h-0.5 bg-bakery-gold mx-auto rounded-full" />
          <p className="font-sans text-base text-bakery-charcoal/70 leading-relaxed">
            Booking custom desserts is simple, transparent, and completely customized. Follow these 4 easy steps to bring Trisha’s premium bakes to your event.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Horizontal connection line for desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-bakery-gold/10 via-bakery-gold/25 to-bakery-gold/10 -z-10" />

          {ORDERING_PROCESS.map((step, index) => {
            const Icon = stepIcons[index];
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                key={step.step}
                className="flex flex-col items-center text-center group space-y-4 px-4 relative"
              >
                {/* Step badge bubble with nested icon */}
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-white border border-bakery-gold/25 flex items-center justify-center text-bakery-gold group-hover:bg-bakery-gold group-hover:text-white transition-all duration-300 shadow-sm z-10">
                    <Icon className="w-6 h-6 stroke-[1.5px]" />
                  </div>
                  <span className="absolute -top-1 -right-2 bg-bakery-pink text-bakery-gold font-serif text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center justify-center border border-bakery-gold/20 shadow-xs">
                    {step.step.toString().padStart(2, '0')}.
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-bakery-charcoal group-hover:text-bakery-gold transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-bakery-charcoal/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
