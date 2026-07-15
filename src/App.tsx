/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowUp, MessageSquare, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureTreats from './components/SignatureTreats';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import OrderingProcess from './components/OrderingProcess';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';

import { SIGNATURE_TREATS } from './data';
import { Treat } from './types';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedTreat, setSelectedTreat] = useState<Treat | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll handler for Back to Top visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenOrderModal = (treat?: Treat) => {
    if (treat) {
      setSelectedTreat(treat);
    } else {
      setSelectedTreat(null);
    }
    setIsOrderModalOpen(true);
  };

  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false);
    setSelectedTreat(null);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen flex flex-col font-sans bg-bakery-cream selection:bg-bakery-pink/80 selection:text-bakery-gold text-bakery-charcoal antialiased overflow-x-hidden">
      
      {/* 1. Header Navbar */}
      <Navbar onOpenOrderModal={() => handleOpenOrderModal()} />

      {/* 2. Main Sections */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero onOpenOrderModal={() => handleOpenOrderModal()} />

        {/* About Section */}
        <About />

        {/* Signature Treats Menu Section */}
        <SignatureTreats onSelectTreat={(treat) => handleOpenOrderModal(treat)} />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* Masonry Design Gallery Section */}
        <Gallery />

        {/* Customer Reviews Section */}
        <Reviews />

        {/* Interactive Timeline Order Steps */}
        <OrderingProcess />

        {/* Accordion FAQ Section */}
        <FAQ />

        {/* Comprehensive Contact Form & Vector Radius Map */}
        <Contact />

      </main>

      {/* 3. Footer */}
      <Footer />

      {/* 4. Full-Featured Interactive Customization Order Dialog */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={handleCloseOrderModal}
        selectedTreat={selectedTreat}
        allTreats={SIGNATURE_TREATS}
      />

      {/* 5. FLOATING INTERACTIVE SHORTCUTS */}
      
      {/* Floating WhatsApp Quick-Chat Button */}
      <motion.a
        id="floating-whatsapp"
        href="https://wa.me/15105553192?text=Hi%20Trisha!%20I'm%20visiting%20your%20website%20and%20would%20love%20to%20inquire%20about%20a%20custom%20dessert%20booking.%20🎂"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        className="fixed bottom-6 left-6 z-35 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 hover:scale-105 transition-all duration-300 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-white text-emerald-500 group-hover:rotate-6 transition-transform" />
        
        {/* Floating tooltip highlight */}
        <span className="absolute left-14 bg-bakery-charcoal text-white text-xs font-bold font-sans py-1.5 px-3.5 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 whitespace-nowrap shadow-md border border-white/10">
          Chat with Trisha Live
        </span>
        
        {/* Pulsing notification notification */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-bakery-pink opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-bakery-gold border border-white"></span>
        </span>
      </motion.a>

      {/* Floating "Back to Top" Action Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            id="back-to-top"
            onClick={scrollToTop}
            initial={{ y: 20, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="fixed bottom-6 right-6 z-35 bg-white hover:bg-bakery-gold text-bakery-charcoal hover:text-white p-3.5 rounded-full border border-bakery-gold/25 hover:border-transparent shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5.5 h-5.5 stroke-[2.5px]" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
