/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Check, Send, ShoppingBag } from 'lucide-react';
import { Treat, OrderFormState } from '../types';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTreat: Treat | null;
  allTreats: Treat[];
}

export default function OrderModal({ isOpen, onClose, selectedTreat, allTreats }: OrderModalProps) {
  const [currentTreat, setCurrentTreat] = useState<Treat | null>(null);
  const [formData, setFormData] = useState<OrderFormState>({
    treatId: '',
    treatName: '',
    flavor: '',
    size: '',
    lettering: '',
    quantity: 1,
    deliveryDate: '',
    deliveryMethod: 'pickup',
    specialInstructions: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsAppLink, setWhatsAppLink] = useState('');

  // Sync state with selected treat
  useEffect(() => {
    if (selectedTreat) {
      setCurrentTreat(selectedTreat);
      setFormData((prev) => ({
        ...prev,
        treatId: selectedTreat.id,
        treatName: selectedTreat.name,
        flavor: selectedTreat.flavors?.[0] || '',
        size: selectedTreat.sizes?.[0] || '',
      }));
    } else if (allTreats.length > 0) {
      // Default to first treat if opened blank
      const first = allTreats[0];
      setCurrentTreat(first);
      setFormData((prev) => ({
        ...prev,
        treatId: first.id,
        treatName: first.name,
        flavor: first.flavors?.[0] || '',
        size: first.sizes?.[0] || '',
      }));
    }
  }, [selectedTreat, isOpen, allTreats]);

  // Handle treat type dropdown swap
  const handleTreatChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const treatId = e.target.value;
    const found = allTreats.find((t) => t.id === treatId);
    if (found) {
      setCurrentTreat(found);
      setFormData((prev) => ({
        ...prev,
        treatId: found.id,
        treatName: found.name,
        flavor: found.flavors?.[0] || '',
        size: found.sizes?.[0] || '',
      }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDeliveryMethod = (method: 'pickup' | 'delivery') => {
    setFormData((prev) => ({
      ...prev,
      deliveryMethod: method,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compile dynamic WhatsApp Message
    const businessPhone = '15105553192'; // Trisha's home bakery line
    const textMessage = `🍰 *NEW BAKERY ORDER REQUEST* 🍰
-----------------------------------
👤 *Customer Details:*
• Name: ${formData.customerName}
• Phone: ${formData.customerPhone}
• Email: ${formData.customerEmail}

🧁 *Order Details:*
• Item: ${formData.treatName}
• Flavor: ${formData.flavor || 'Standard/Assorted'}
• Size/Quantity Option: ${formData.size || 'Standard'}
• Custom Lettering: ${formData.lettering ? `"${formData.lettering}"` : 'None'}
• Quantity: ${formData.quantity}x

🚚 *Logistics:*
• Date Required: ${formData.deliveryDate}
• Method: ${formData.deliveryMethod === 'delivery' ? '🚗 Temperature-Controlled Delivery' : '🏪 In-Store Bakery Pickup'}
${formData.specialInstructions ? `\n📝 *Special Request:* ${formData.specialInstructions}` : ''}
-----------------------------------
*Freshly Baked by Trisha*`;

    const encodedText = encodeURIComponent(textMessage);
    const link = `https://wa.me/${businessPhone}?text=${encodedText}`;
    
    // Save to orders history
    const previousOrders = JSON.parse(localStorage.getItem('bakery_orders') || '[]');
    const newOrder = {
      ...formData,
      id: `ord-${Date.now()}`,
      timestamp: new Date().toISOString(),
      whatsappUrl: link,
    };
    localStorage.setItem('bakery_orders', JSON.stringify([newOrder, ...previousOrders]));

    setWhatsAppLink(link);
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="bg-bakery-cream max-w-2xl w-full rounded-[40px] overflow-hidden shadow-2xl border-2 border-bakery-pink z-10 flex flex-col max-h-[90vh] relative"
          >
            {/* Header */}
            <div className="p-6 border-b border-bakery-beige flex items-center justify-between bg-white shrink-0">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-bakery-gold" />
                <h3 className="font-serif text-xl sm:text-2xl text-bakery-charcoal font-semibold">
                  Customize Your Bake
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-bakery-charcoal/60 hover:text-bakery-gold hover:bg-bakery-pink/50 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5.5 h-5.5" />
              </button>
            </div>

            {/* Scrollable Form Area */}
            <div className="overflow-y-auto p-6 sm:p-8 flex-1 bg-bakery-cream/40">
              
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Step 1: Selection & Options */}
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-bakery-gold border-b border-bakery-beige pb-1">
                      1. Dessert Selection
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Select Dessert */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-bakery-charcoal">Select Item</label>
                        <select
                          name="treatId"
                          value={formData.treatId}
                          onChange={handleTreatChange}
                          className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:border-bakery-gold focus:outline-hidden font-sans"
                        >
                          {allTreats.map((treat) => (
                            <option key={treat.id} value={treat.id}>
                              {treat.name} (from ${treat.startingPrice})
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Flavor selection */}
                      {currentTreat?.flavors && currentTreat.flavors.length > 0 && (
                        <div className="space-y-1.5">
                          <label className="block text-xs font-semibold text-bakery-charcoal">Choose Flavor</label>
                          <select
                            name="flavor"
                            value={formData.flavor}
                            onChange={handleChange}
                            className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                            required
                          >
                            {currentTreat.flavors.map((fl) => (
                              <option key={fl} value={fl}>
                                {fl}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Size option */}
                      {currentTreat?.sizes && currentTreat.sizes.length > 0 && (
                        <div className="space-y-1.5">
                          <label className="block text-xs font-semibold text-bakery-charcoal">Choose Size / Options</label>
                          <select
                            name="size"
                            value={formData.size}
                            onChange={handleChange}
                            className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                            required
                          >
                            {currentTreat.sizes.map((sz) => (
                              <option key={sz} value={sz}>
                                {sz}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Quantity */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-bakery-charcoal">Quantity Needed</label>
                        <input
                          type="number"
                          name="quantity"
                          value={formData.quantity}
                          onChange={handleChange}
                          min="1"
                          max="20"
                          className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                          required
                        />
                      </div>
                    </div>

                    {/* Cake Inscription/Lettering */}
                    {currentTreat?.category === 'Cakes' && (
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-bakery-charcoal flex justify-between">
                          <span>Custom Inscription Lettering (Optional)</span>
                          <span className="text-[10px] text-bakery-charcoal/50 font-normal">e.g. "Happy Birthday Sarah!"</span>
                        </label>
                        <input
                          type="text"
                          name="lettering"
                          value={formData.lettering}
                          onChange={handleChange}
                          placeholder="Maximum 25 characters"
                          maxLength={35}
                          className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                        />
                      </div>
                    )}
                  </div>

                  {/* Step 2: Logistics */}
                  <div className="space-y-4 pt-4">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-bakery-gold border-b border-bakery-beige pb-1">
                      2. Logistics & Schedule
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Date selection */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-bakery-charcoal flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5 text-bakery-gold" />
                          <span>Delivery/Pickup Date</span>
                        </label>
                        <input
                          type="date"
                          name="deliveryDate"
                          value={formData.deliveryDate}
                          onChange={handleChange}
                          className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                          required
                        />
                        <span className="text-[10px] text-bakery-charcoal/60 leading-tight block">We require 3 days advance notice.</span>
                      </div>

                      {/* Delivery method toggle */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-bakery-charcoal">Fulfillment Method</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => handleDeliveryMethod('pickup')}
                            className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                              formData.deliveryMethod === 'pickup'
                                ? 'bg-bakery-gold/15 text-bakery-gold border-bakery-gold'
                                : 'bg-white border-bakery-beige text-bakery-charcoal/85'
                            }`}
                          >
                            🏪 Home Pickup
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeliveryMethod('delivery')}
                            className={`p-3 rounded-xl text-xs font-semibold border transition-all ${
                              formData.deliveryMethod === 'delivery'
                                ? 'bg-bakery-gold/15 text-bakery-gold border-bakery-gold'
                                : 'bg-white border-bakery-beige text-bakery-charcoal/85'
                            }`}
                          >
                            🚗 Hand Delivery
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Customer Details */}
                  <div className="space-y-4 pt-4">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-bakery-gold border-b border-bakery-beige pb-1">
                      3. Contact Information
                    </h4>

                    <div className="space-y-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-bakery-charcoal">Your Name</label>
                        <input
                          type="text"
                          name="customerName"
                          value={formData.customerName}
                          onChange={handleChange}
                          placeholder="e.g. Jane Doe"
                          className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                          required
                        />
                      </div>

                      {/* Phone & Email Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-xs font-semibold text-bakery-charcoal">Mobile Phone (WhatsApp enabled)</label>
                          <input
                            type="tel"
                            name="customerPhone"
                            value={formData.customerPhone}
                            onChange={handleChange}
                            placeholder="e.g. +1 510 555 1234"
                            className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                            required
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-xs font-semibold text-bakery-charcoal">Email Address</label>
                          <input
                            type="email"
                            name="customerEmail"
                            value={formData.customerEmail}
                            onChange={handleChange}
                            placeholder="e.g. jane@example.com"
                            className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                            required
                          />
                        </div>
                      </div>

                      {/* Special instructions */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-semibold text-bakery-charcoal">Special Requests / Allergies / Notes</label>
                        <textarea
                          name="specialInstructions"
                          value={formData.specialInstructions}
                          onChange={handleChange}
                          rows={3}
                          placeholder="Describe color preferences, allergen restrictions, custom theme descriptors, reference link notes..."
                          className="w-full text-sm rounded-xl border border-bakery-beige bg-white p-3 text-bakery-charcoal focus:ring-1 focus:ring-bakery-gold focus:outline-hidden font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submission Footer */}
                  <div className="pt-6 border-t border-bakery-beige flex items-center justify-between">
                    <span className="text-xs text-bakery-charcoal/65">
                      Est. Total: <strong className="text-sm font-semibold text-bakery-gold">${(currentTreat?.startingPrice || 0) * formData.quantity}</strong>
                    </span>
                    <button
                      type="submit"
                      className="bg-bakery-gold hover:bg-bakery-charcoal text-white hover:text-bakery-cream font-sans text-sm font-semibold px-6 py-3 rounded-full shadow-md flex items-center space-x-1.5 transition-colors"
                    >
                      <Check className="w-4 h-4" />
                      <span>Confirm Custom Order</span>
                    </button>
                  </div>

                </form>
              ) : (
                /* SUCCESS STATE */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 px-4 space-y-6 flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 flex items-center justify-center shadow-xs">
                    <Check className="w-8 h-8 stroke-[3px]" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl font-bold text-bakery-charcoal">
                      Order Form Confirmed!
                    </h4>
                    <p className="font-sans text-sm text-bakery-charcoal/75 max-w-md mx-auto">
                      Thank you, <strong className="text-bakery-charcoal font-medium">{formData.customerName}</strong>! We have recorded your custom cake options. To complete your booking, please click below to send your structured order details straight to Trisha via WhatsApp.
                    </p>
                  </div>

                  {/* Pre-packaged Details list */}
                  <div className="bg-white border border-bakery-beige p-6 rounded-2xl text-left text-xs space-y-2 w-full max-w-md shadow-xs">
                    <div className="flex justify-between border-b border-bakery-beige pb-2 mb-2 font-bold text-bakery-charcoal uppercase">
                      <span>Selection Summaries</span>
                      <span>Estimated Base</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-bakery-charcoal/70">Item Name:</span>
                      <span className="font-semibold text-bakery-charcoal">{formData.treatName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-bakery-charcoal/70">Flavor Profile:</span>
                      <span className="font-semibold text-bakery-charcoal">{formData.flavor}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-bakery-charcoal/70">Size Selected:</span>
                      <span className="font-semibold text-bakery-charcoal">{formData.size}</span>
                    </div>
                    {formData.lettering && (
                      <div className="flex justify-between">
                        <span className="text-bakery-charcoal/70">Custom Lettering:</span>
                        <span className="font-semibold text-bakery-charcoal">"{formData.lettering}"</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-bakery-charcoal/70">Date Requested:</span>
                      <span className="font-semibold text-bakery-charcoal">{formData.deliveryDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-bakery-charcoal/70">Fulfillment Method:</span>
                      <span className="font-semibold text-bakery-charcoal capitalize">{formData.deliveryMethod}</span>
                    </div>
                    <div className="flex justify-between border-t border-bakery-beige pt-2 mt-2 font-bold text-bakery-gold text-sm">
                      <span>Total Base Price:</span>
                      <span>${(currentTreat?.startingPrice || 0) * formData.quantity}</span>
                    </div>
                  </div>

                  {/* WhatsApp send button */}
                  <div className="pt-4 flex flex-col sm:flex-row gap-3 w-full max-w-md">
                    <a
                      href={whatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-sans text-sm font-semibold py-3 px-6 rounded-full flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      <Send className="w-4 h-4 fill-white text-emerald-500" />
                      <span>Send to Trisha via WhatsApp</span>
                    </a>
                    <button
                      onClick={resetForm}
                      className="bg-bakery-beige hover:bg-bakery-pink text-bakery-charcoal font-sans text-sm font-semibold py-3 px-6 rounded-full transition-colors"
                    >
                      Close & Back to Site
                    </button>
                  </div>

                  <p className="text-[10px] text-bakery-charcoal/50 leading-relaxed font-sans max-w-xs mx-auto">
                    Note: Trisha requires a 50% deposit to lock in your date. After receiving your WhatsApp, she will review options and send payment instructions.
                  </p>
                </motion.div>
              )}

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
