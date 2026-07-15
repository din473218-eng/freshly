/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 bg-white relative overflow-hidden"
    >
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-bakery-pink/20 rounded-full blur-3xl -z-10 translate-x-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-bakery-gold block">
            Got Questions?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-bakery-charcoal font-semibold tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-0.5 bg-bakery-gold mx-auto rounded-full" />
          <p className="font-sans text-base text-bakery-charcoal/70 leading-relaxed">
            Everything you need to know about custom cakes, celebration orders, and reliable home delivery.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="border-2 border-bakery-pink rounded-[32px] overflow-hidden bg-bakery-cream/20 transition-all hover:bg-bakery-cream/40"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-hidden group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle className="w-5 h-5 text-bakery-gold shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
                    <span className="font-sans font-semibold text-base text-bakery-charcoal group-hover:text-bakery-gold transition-colors duration-300">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-bakery-charcoal/50 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-bakery-gold' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-bakery-beige/40">
                        <p className="font-sans text-sm sm:text-base text-bakery-charcoal/75 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Call to action below FAQ */}
        <div className="mt-12 text-center p-6 bg-bakery-pink/35 border-2 border-bakery-pink rounded-[32px] max-w-xl mx-auto">
          <p className="font-sans text-xs sm:text-sm text-bakery-charcoal/80">
            Have a different question or a custom requirement not covered here?
            <br />
            <a
              href="#contact"
              className="text-bakery-gold font-bold underline ml-1 hover:text-bakery-charcoal transition-colors"
              onClick={(e) => {
                e.preventDefault();
                const target = document.querySelector('#contact');
                if (target) {
                  window.scrollTo({
                    top: target.getBoundingClientRect().top + window.pageYOffset - 80,
                    behavior: 'smooth',
                  });
                }
              }}
            >
              Get in touch with Trisha directly.
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
