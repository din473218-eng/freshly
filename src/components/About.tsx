/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart, Award, Sparkles, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { IMAGES } from '../data';

export default function About() {
  const values = [
    {
      title: 'Handcrafted with Love',
      description: 'Every recipe is formulated and made by Trisha herself, combining time-tested techniques with a modern design sensibility.',
      icon: Heart,
    },
    {
      title: 'Commitment to Freshness',
      description: 'We bake in small, deliberate batches. Eggs are cracked fresh, and our fruits are picked from local markets at peak ripeness.',
      icon: Sparkles,
    },
    {
      title: 'Flawless Artistic Presentation',
      description: 'We believe a dessert should taste sublime and look like a work of art. Our visual details are meticulously hand-painted and styled.',
      icon: Award,
    },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-24 bg-white relative overflow-hidden"
    >
      {/* Background soft blurs */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-bakery-pink/35 rounded-full blur-3xl -z-10 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* About Image (Left) */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="relative rounded-[40px] overflow-hidden shadow-xl border-2 border-bakery-pink bg-bakery-cream"
            >
              <img
                src={IMAGES.about}
                alt="Trisha hand-crafting a luxury wedding cake"
                className="w-full aspect-[4/3] object-cover hover:scale-103 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Decorative Absolute Box */}
              <div className="absolute -bottom-6 -right-6 w-36 h-36 bg-bakery-pink/50 rounded-full blur-xl -z-10" />
            </motion.div>

            {/* Float badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-5 -right-5 bg-white shadow-xl border border-bakery-pink p-5 rounded-2xl max-w-[200px]"
            >
              <span className="block text-3xl font-serif font-bold text-bakery-gold">100%</span>
              <span className="block text-xs font-semibold text-bakery-charcoal mt-1">Homemade Quality</span>
              <p className="text-[10px] text-bakery-charcoal/70 leading-normal mt-1">No artificial flavorings, preservatives, or pre-made baking mixes ever.</p>
            </motion.div>
          </div>

          {/* About Content (Right) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-bakery-gold block">
                The Story Behind the Crumbs
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-bakery-charcoal font-semibold tracking-tight leading-tight">
                Freshly Baked by Trisha
              </h2>
              <div className="w-16 h-0.5 bg-bakery-gold rounded-full" />
            </div>

            <div className="space-y-4 text-bakery-charcoal/80 font-sans text-base leading-relaxed">
              <p>
                What started as a childhood fascination of watching cookie dough puff up in a warm home oven has bloomed into a passionate, upscale baking pursuit. <strong className="text-bakery-charcoal font-medium">Freshly Baked by Trisha</strong> was born out of a simple belief: every life milestone deserves to be celebrated with an extraordinary, custom-baked centerpiece.
              </p>
              <p>
                Trisha sources only premium, farm-fresh ingredients to craft custom cakes, delicate cupcakes, rich fudge brownies, and hand-painted sugar cookies that speak directly to the heart. We focus on boutique quality, ensuring each creation is fully tailored to our client’s aesthetic dream and flavor cravings.
              </p>
            </div>

            {/* Quick Bullet List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Individually customized orders',
                'Imported Belgian chocolate bases',
                'Pure Madagascar vanilla extracts',
                'Stunning, hand-piped floral art',
                'Secure temperature-controlled delivery',
                'Luxe, satin-ribboned boxes',
              ].map((bullet) => (
                <div key={bullet} className="flex items-center space-x-2 text-sm text-bakery-charcoal/90">
                  <div className="w-5 h-5 rounded-full bg-bakery-pink flex items-center justify-center text-bakery-gold-light shrink-0">
                    <Check className="w-3.5 h-3.5 text-bakery-gold stroke-[3px]" />
                  </div>
                  <span className="font-medium font-sans">{bullet}</span>
                </div>
              ))}
            </div>

            {/* Values Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-bakery-beige/70">
              {values.map((v, idx) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-bakery-pink flex items-center justify-center text-bakery-gold">
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <h4 className="font-sans font-semibold text-xs text-bakery-charcoal uppercase tracking-wider">
                      {v.title}
                    </h4>
                    <p className="text-xs text-bakery-charcoal/70 leading-relaxed font-sans">
                      {v.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
