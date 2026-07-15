/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Phone, Mail, Clock, MapPin, Send, Check, MessageSquare, Map } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API form submission
    setSubmitted(true);
    // Reset form after some time
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 5000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const contactDetails = [
    {
      title: 'Phone & Text',
      info: '+1 (510) 555-3192',
      subInfo: 'WhatsApp Enabled • Call/Text',
      icon: Phone,
      actionLink: 'tel:+15105553192',
    },
    {
      title: 'Email Address',
      info: 'hello@freshlybakedbytrisha.com',
      subInfo: 'General inquiries & booking sheets',
      icon: Mail,
      actionLink: 'mailto:hello@freshlybakedbytrisha.com',
    },
    {
      title: 'Business Hours',
      info: 'Wed - Sun: 9:00 AM - 6:00 PM',
      subInfo: 'Closed Mondays & Tuesdays',
      icon: Clock,
      actionLink: null,
    },
    {
      title: 'Home Bakery Location',
      info: 'Piedmont, Oakland, CA',
      subInfo: 'Pickups by appointment only',
      icon: MapPin,
      actionLink: null,
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-bakery-cream/35 border-t border-bakery-beige/40 relative overflow-hidden"
    >
      {/* Decorative blurs */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-bakery-pink/25 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-bakery-gold block">
            Begin Your Celebration
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-bakery-charcoal font-semibold tracking-tight">
            Contact Freshly Baked
          </h2>
          <div className="w-16 h-0.5 bg-bakery-gold mx-auto rounded-full" />
          <p className="font-sans text-base text-bakery-charcoal/70 leading-relaxed">
            Ready to design the perfect handcrafted dessert for your special occasion? Drop us a message, email us directly, or chat on WhatsApp!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Form & General Info */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-[40px] border-2 border-bakery-pink shadow-md space-y-8">
            
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-semibold text-bakery-charcoal">
                Send a Message
              </h3>
              <p className="font-sans text-sm text-bakery-charcoal/70">
                Complete this form and Trisha will reply within 24 business hours.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl flex flex-col items-center text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-white text-emerald-500 border border-emerald-100 flex items-center justify-center shadow-xs">
                  <Check className="w-6 h-6 stroke-[3px]" />
                </div>
                <h4 className="font-serif text-lg font-bold text-bakery-charcoal">
                  Message Sent Successfully!
                </h4>
                <p className="font-sans text-xs sm:text-sm text-bakery-charcoal/70 max-w-xs">
                  Thank you for reaching out to us. We have received your inquiry and Trisha will respond shortly!
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-bakery-charcoal">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Jane Doe"
                      className="w-full text-sm rounded-xl border border-bakery-beige bg-bakery-cream/20 p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-bakery-charcoal">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder="e.g. jane@example.com"
                      className="w-full text-sm rounded-xl border border-bakery-beige bg-bakery-cream/20 p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-bakery-charcoal">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formState.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. Inquiry about birthday cake"
                    className="w-full text-sm rounded-xl border border-bakery-beige bg-bakery-cream/20 p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-bakery-charcoal">Your Message</label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Describe your event details, flavor preferences, serving counts, or questions..."
                    className="w-full text-sm rounded-xl border border-bakery-beige bg-bakery-cream/20 p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-bakery-gold hover:bg-bakery-charcoal text-white hover:text-bakery-cream font-sans text-sm font-semibold py-3.5 rounded-xl shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}

            {/* Quick WhatsApp chat row */}
            <div className="pt-6 border-t border-bakery-beige/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <span className="block text-xs font-bold text-bakery-charcoal">Need an instant response?</span>
                <span className="block text-[11px] text-bakery-charcoal/65">Trisha answers fast on live chat.</span>
              </div>
              <a
                href="https://wa.me/15105553192"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-50 border border-emerald-200 text-emerald-600 hover:bg-emerald-500 hover:text-white px-5 py-2.5 rounded-full font-sans text-xs font-bold flex items-center space-x-1.5 transition-all shadow-2xs"
              >
                <MessageSquare className="w-4 h-4 fill-emerald-50 text-emerald-600 hover:fill-emerald-500" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Details & Vector Map */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactDetails.map((detail, idx) => {
                const IconComponent = detail.icon;
                const CardElement = detail.actionLink ? 'a' : 'div';
                return (
                  <CardElement
                    key={detail.title}
                    href={detail.actionLink || undefined}
                    className={`bg-white p-5 rounded-2xl border border-bakery-beige/60 flex flex-col space-y-3 shadow-2xs ${
                      detail.actionLink ? 'hover:border-bakery-gold/30 hover:shadow-sm cursor-pointer' : ''
                    }`}
                  >
                    <div className="w-8 h-8 rounded-lg bg-bakery-pink flex items-center justify-center text-bakery-gold">
                      <IconComponent className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-xs text-bakery-charcoal uppercase tracking-wider">
                        {detail.title}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm font-semibold text-bakery-charcoal mt-1 line-clamp-2">
                        {detail.info}
                      </p>
                      <p className="font-sans text-[10px] text-bakery-charcoal/60 mt-0.5">
                        {detail.subInfo}
                      </p>
                    </div>
                  </CardElement>
                );
              })}
            </div>

            {/* Simulated Vector Delivery Map */}
            <div className="bg-white rounded-[40px] p-6 border-2 border-bakery-pink shadow-md space-y-4">
              <div className="flex items-center space-x-2 pb-2 border-b border-bakery-beige/50">
                <Map className="w-5 h-5 text-bakery-gold" />
                <div>
                  <h4 className="font-serif text-base font-semibold text-bakery-charcoal">
                    Our Hand-Delivery Coverage
                  </h4>
                  <p className="text-[10px] text-bakery-charcoal/65 font-sans">
                    30-mile radius temperature-controlled secure logistics.
                  </p>
                </div>
              </div>

              {/* Vector Map Illustration */}
              <div className="relative aspect-video rounded-xl bg-bakery-pink/20 border border-bakery-gold/10 overflow-hidden flex items-center justify-center">
                {/* Concentric circles showing radius */}
                <div className="absolute w-44 h-44 rounded-full border border-dashed border-bakery-gold/15 bg-bakery-gold/2 flex items-center justify-center">
                  <div className="absolute w-28 h-28 rounded-full border border-dashed border-bakery-gold/20 bg-bakery-gold/4 flex items-center justify-center">
                    <div className="absolute w-12 h-12 rounded-full border border-bakery-gold/30 bg-bakery-gold/10 flex items-center justify-center">
                      {/* Location Pin */}
                      <MapPin className="w-5 h-5 text-bakery-gold fill-bakery-gold/20 animate-bounce" />
                    </div>
                  </div>
                </div>

                {/* Simulated bay/land paths */}
                <div className="absolute top-0 bottom-0 left-0 w-1/4 bg-blue-100/30 border-r border-blue-200/20" />
                <div className="absolute top-4 right-10 bg-bakery-beige/40 rounded-full py-1 px-2.5 text-[8px] font-bold text-bakery-charcoal border border-bakery-beige/50 uppercase tracking-widest">
                  Oakland Hills
                </div>
                <div className="absolute bottom-4 left-6 bg-bakery-beige/40 rounded-full py-1 px-2.5 text-[8px] font-bold text-bakery-charcoal border border-bakery-beige/50 uppercase tracking-widest">
                  San Francisco
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 border border-bakery-gold/30 shadow-md py-1 px-2.5 rounded-lg text-[9px] font-bold text-bakery-charcoal">
                  📍 Piedmont Home Bakery
                </div>

                {/* Radius guide banner */}
                <div className="absolute bottom-2 right-2 bg-bakery-charcoal text-white text-[8px] tracking-wide font-bold uppercase py-0.5 px-2 rounded-sm opacity-90">
                  Full East Bay & SF Delivery
                </div>
              </div>

              <p className="font-sans text-[11px] text-bakery-charcoal/70 leading-relaxed">
                🍰 We provide professional, fragile-safe hand-delivery to Piedmont, Oakland, Berkeley, San Francisco, Walnut Creek, and surrounding East Bay cities. Surcharges vary based on distance.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
