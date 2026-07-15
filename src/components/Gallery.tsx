/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = ['All', 'Wedding Cakes', 'Birthday Cakes', 'Cupcakes', 'Cookies', 'Brownies', 'Dessert Tables'];

  const filteredItems = activeFilter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const openLightbox = (itemIndex: number) => {
    // Find index of item in the filtered list
    setLightboxIndex(itemIndex);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section
      id="gallery"
      className="py-20 sm:py-24 bg-bakery-cream/25 border-y border-bakery-beige/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-bakery-gold block">
            Visual Inspirations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-bakery-charcoal font-semibold tracking-tight">
            Our Custom Design Gallery
          </h2>
          <div className="w-16 h-0.5 bg-bakery-gold mx-auto rounded-full" />
          <p className="font-sans text-base text-bakery-charcoal/70 leading-relaxed">
            Take a visual tour through some of Trisha’s favorite custom celebration cakes, rustic dessert spreads, and delicate holiday specials.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 relative ${
                activeFilter === filter
                  ? 'text-bakery-charcoal border-b-2 border-bakery-gold bg-bakery-pink/40'
                  : 'text-bakery-charcoal/70 hover:text-bakery-gold hover:bg-bakery-pink/20'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry / Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative aspect-[3/4] sm:aspect-square lg:aspect-[3/4] rounded-[40px] overflow-hidden cursor-pointer shadow-sm hover:shadow-lg border-2 border-bakery-pink bg-bakery-cream"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-bakery-charcoal/90 via-bakery-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] tracking-wider uppercase font-bold text-bakery-gold">
                      {item.category}
                    </span>
                    <h4 className="font-serif text-lg text-white font-medium leading-tight">
                      {item.title}
                    </h4>
                    <div className="flex items-center space-x-1.5 text-xs text-white/80 pt-1.5 font-sans">
                      <ZoomIn className="w-3.5 h-3.5 text-bakery-gold-light" />
                      <span>Zoom View</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 sm:p-8"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev Button */}
              <button
                onClick={showPrev}
                className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={showNext}
                className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Lightbox Content */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl max-h-[80vh] w-full flex flex-col items-center justify-center"
              >
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border-2 border-white/10"
                  referrerPolicy="no-referrer"
                />
                
                {/* Caption Info */}
                <div className="text-center mt-6 space-y-1 px-4 max-w-lg">
                  <span className="text-xs uppercase tracking-widest font-bold text-bakery-gold">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-medium">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                  <p className="text-xs text-white/60 font-sans">
                    Image {lightboxIndex + 1} of {filteredItems.length} • Crafted by Trisha
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
