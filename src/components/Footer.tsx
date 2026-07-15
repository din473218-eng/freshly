/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Cake, Instagram, Facebook, Mail, Phone, MapPin, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer() {
  const [activeLegalModal, setActiveLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.getBoundingClientRect().top + window.pageYOffset - 80,
        behavior: 'smooth',
      });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-bakery-charcoal text-white pt-16 pb-12 relative overflow-hidden">
        {/* Soft geometric accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-bakery-gold/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/10">
            
            {/* Column 1: Logo & Story */}
            <div className="md:col-span-5 space-y-6">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-full bg-bakery-pink flex items-center justify-center text-bakery-gold border border-bakery-gold/20">
                  <Cake className="w-5 h-5 text-bakery-gold" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-serif text-2xl tracking-tighter leading-none italic text-white">
                    Freshly Baked
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-bakery-gold ml-1 mt-0.5">
                    by Trisha
                  </span>
                </div>
              </div>
              <p className="font-sans text-sm text-white/70 leading-relaxed max-w-sm">
                We design and bake premium celebration cakes, floral cupcakes, and handcrafted dessert boxes in Piedmont, Oakland, California. Handcrafted daily with organic ingredients and infinite love.
              </p>
              
              {/* Social Media Row */}
              <div className="flex items-center space-x-3 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-bakery-gold text-white/80 hover:text-white flex items-center justify-center transition-all duration-300"
                  aria-label="Instagram profile"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-bakery-gold text-white/80 hover:text-white flex items-center justify-center transition-all duration-300"
                  aria-label="Facebook page"
                >
                  <Facebook className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-bakery-gold text-white/80 hover:text-white flex items-center justify-center transition-all duration-300"
                  aria-label="Pinterest boards"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0a12 12 0 0 0-4.37 23.17c-.07-.63-.13-1.62.03-2.31l1.37-5.83s-.35-.7-.35-1.74c0-1.64.95-2.86 2.13-2.86 1 0 1.49.76 1.49 1.67 0 1.01-.64 2.52-.98 3.92-.28 1.18.59 2.14 1.75 2.14 2.1 0 3.72-2.22 3.72-5.42 0-2.83-2.04-4.81-4.94-4.81-3.37 0-5.35 2.53-5.35 5.14 0 1.02.39 2.11.88 2.71a.3.3 0 0 1 .07.29l-.33 1.35c-.05.22-.18.27-.4.17-1.52-.71-2.47-2.92-2.47-4.7 0-3.83 2.78-7.35 8.03-7.35 4.22 0 7.49 3 7.49 7.02 0 4.19-2.64 7.56-6.3 7.56-1.23 0-2.39-.64-2.79-1.4l-.76 2.9c-.27 1.05-1 2.37-1.49 3.16A12 12 0 1 0 12 0z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-3 space-y-5">
              <h4 className="font-serif text-base font-semibold tracking-wide text-bakery-gold-light">
                Quick Navigation
              </h4>
              <ul className="space-y-2.5">
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'About Trisha', href: '#about' },
                  { name: 'Signature Treats', href: '#menu' },
                  { name: 'Why Choose Us', href: '#why-us' },
                  { name: 'Photo Gallery', href: '#gallery' },
                  { name: 'Client Reviews', href: '#reviews' },
                  { name: 'FAQs', href: '#faq' },
                  { name: 'Get In Touch', href: '#contact' },
                ].map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="font-sans text-sm text-white/75 hover:text-bakery-gold transition-colors duration-200"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact Summary */}
            <div className="md:col-span-4 space-y-5">
              <h4 className="font-serif text-base font-semibold tracking-wide text-bakery-gold-light">
                Contact & Bookings
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 text-sm text-white/80">
                  <Phone className="w-5 h-5 text-bakery-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white">Call or Text</span>
                    <a href="tel:+15105553192" className="hover:text-bakery-gold transition-colors">
                      +1 (510) 555-3192
                    </a>
                  </div>
                </li>
                <li className="flex items-start space-x-3 text-sm text-white/80">
                  <Mail className="w-5 h-5 text-bakery-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white">Inquiries</span>
                    <a href="mailto:hello@freshlybakedbytrisha.com" className="hover:text-bakery-gold transition-colors">
                      hello@freshlybakedbytrisha.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start space-x-3 text-sm text-white/80">
                  <MapPin className="w-5 h-5 text-bakery-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-white">Piedmont Location</span>
                    <span>Oakland Hills, California (By appointment only)</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>

          {/* Legal / Bottom Row */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p className="font-sans text-center sm:text-left">
              © {currentYear} Freshly Baked by Trisha. Handcrafted with devotion. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <button
                onClick={() => setActiveLegalModal('privacy')}
                className="hover:text-bakery-gold transition-colors focus:outline-hidden"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setActiveLegalModal('terms')}
                className="hover:text-bakery-gold transition-colors focus:outline-hidden"
              >
                Terms & Conditions
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Inline Legal Modals */}
      <AnimatePresence>
        {activeLegalModal !== null && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveLegalModal(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-bakery-cream text-bakery-charcoal max-w-xl w-full rounded-[40px] p-6 sm:p-8 shadow-2xl border-2 border-bakery-pink z-10 space-y-4 max-h-[80vh] overflow-y-auto relative"
            >
              <button
                onClick={() => setActiveLegalModal(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full text-bakery-charcoal/50 hover:text-bakery-gold hover:bg-bakery-pink/50 transition-all"
                aria-label="Close legal modal"
              >
                <X className="w-5 h-5" />
              </button>

              {activeLegalModal === 'privacy' ? (
                <>
                  <h3 className="font-serif text-2xl font-bold text-bakery-charcoal border-b border-bakery-beige pb-2">
                    Privacy Policy
                  </h3>
                  <div className="space-y-3 font-sans text-xs sm:text-sm text-bakery-charcoal/85 leading-relaxed">
                    <p>
                      <strong>Effective Date: July 15, 2026</strong>
                    </p>
                    <p>
                      At Freshly Baked by Trisha, we respect and safeguard the privacy of our website visitors and clients. This Privacy Policy details how we handle the personal information you submit to us:
                    </p>
                    <p>
                      <strong>1. Information Collection:</strong> When you customize or confirm an order via our Order Form, or contact us through our website contact form, we collect your name, email, phone number, delivery preferences, and any special instructions you submit.
                    </p>
                    <p>
                      <strong>2. Information Usage:</strong> We utilize this information exclusively to process custom baking requests, fulfill pick-up or delivery scheduling, handle payment processing, and correspond with you directly on order updates or clarifications.
                    </p>
                    <p>
                      <strong>3. Security & Sharing:</strong> We do not sell, rent, or lease your personal details to third parties. All collected information is stored securely inside client-side local registers and used to pre-populate WhatsApp messaging integrations. We only utilize trusted third-party applications for payment validation.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="font-serif text-2xl font-bold text-bakery-charcoal border-b border-bakery-beige pb-2">
                    Terms & Conditions
                  </h3>
                  <div className="space-y-3 font-sans text-xs sm:text-sm text-bakery-charcoal/85 leading-relaxed">
                    <p>
                      <strong>Effective Date: July 15, 2026</strong>
                    </p>
                    <p>
                      Welcome to Freshly Baked by Trisha. By placing an order or using our custom reservation facilities, you agree to comply with the following contractual terms:
                    </p>
                    <p>
                      <strong>1. Booking Deposits:</strong> To confirm and lock your date on Trisha’s baking calendar, a 50% non-refundable deposit is required. Sizing, design specs, and scheduling are only fully validated once the deposit is cleared.
                    </p>
                    <p>
                      <strong>2. Final Payments:</strong> The remaining 50% balance must be settled 3 business days prior to delivery or pickup. If final payments are not cleared on time, we reserve the right to cancel or withhold production.
                    </p>
                    <p>
                      <strong>3. Changes & Cancellations:</strong> Modifications to cake sizes, flavor specifications, or custom frosting lettering can be requested up to 7 days before fulfillment. Surcharges may apply. In the event of customer cancellation, the 50% deposit remains non-refundable.
                    </p>
                    <p>
                      <strong>4. Allergens Warning:</strong> Our custom home bakery handles nuts, milk, soy, wheat, and gluten. While we adhere to strict sanitizing methods, we cannot guarantee zero cross-contamination.
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
