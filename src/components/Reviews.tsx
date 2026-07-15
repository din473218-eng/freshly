/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { REVIEWS } from '../data';

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 bg-white relative overflow-hidden"
    >
      {/* Decorative top soft wave blur */}
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-bakery-pink/30 rounded-full blur-3xl -z-10 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-bakery-gold block">
            Love Letters & Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-bakery-charcoal font-semibold tracking-tight">
            Loved by Our Community
          </h2>
          <div className="w-16 h-0.5 bg-bakery-gold mx-auto rounded-full" />
          <p className="font-sans text-base text-bakery-charcoal/70 leading-relaxed">
            There is nothing more rewarding than playing a small, sweet part in your most cherished milestones. Read what our lovely clients have to say.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              key={review.id}
              className="bg-white p-8 rounded-[40px] border border-bakery-pink relative flex flex-col justify-between shadow-lg hover:shadow-xl hover:border-bakery-gold/30 transition-all duration-300"
            >
              {/* Quote mark inside card */}
              <Quote className="absolute top-6 right-8 w-10 h-10 text-bakery-pink-dark stroke-[1.5px] opacity-25" />

              <div className="space-y-6">
                {/* Stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 text-bakery-gold fill-bakery-gold" />
                  ))}
                </div>

                {/* Comment */}
                <p className="font-serif text-sm text-bakery-charcoal/90 leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center space-x-4 pt-6 mt-6 border-t border-bakery-pink-dark/10">
                <div className="relative">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-11 h-11 rounded-full object-cover border-2 border-bakery-pink-dark"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-bakery-charcoal">
                    {review.name}
                  </h4>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className="text-[10px] text-bakery-gold font-semibold uppercase tracking-wider">
                      {review.tag}
                    </span>
                    <span className="text-[10px] text-bakery-charcoal/40">•</span>
                    <span className="text-[10px] text-bakery-charcoal/50 font-sans">
                      {review.date}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
