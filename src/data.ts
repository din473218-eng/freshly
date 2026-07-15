/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Treat, GalleryItem, Review, FAQItem } from './types';

// Custom generated image paths from our tool execution
export const IMAGES = {
  hero: '/src/assets/images/hero_bakery_banner_1784134271143.jpg',
  about: '/src/assets/images/trisha_baking_1784134286439.jpg',
  customCake: '/src/assets/images/custom_wedding_cake_1784134301464.jpg',
  customCupcakes: '/src/assets/images/custom_cupcakes_1784134316372.jpg',
};

export const SIGNATURE_TREATS: Treat[] = [
  {
    id: 'treat-custom-cakes',
    name: 'Custom Celebration Cakes',
    category: 'Cakes',
    description: 'Bespoke multi-tiered cakes made with premium ingredients, designed specifically for your special day. Fully customizable flavors, fillings, and structural designs.',
    startingPrice: 85,
    image: IMAGES.customCake,
    popular: true,
    flavors: ['Classic Vanilla Bean', 'Rich Belgian Chocolate', 'Red Velvet with Cream Cheese', 'Salted Caramel Praline', 'Lemon Raspberry Zest'],
    sizes: ['6" Round (Serves 12-15)', '8" Round (Serves 20-25)', 'Custom Multi-Tier (Serves 40+)'],
  },
  {
    id: 'treat-birthday-cakes',
    name: 'Elegant Birthday Cakes',
    category: 'Cakes',
    description: 'Charming single and double-tier birthday cakes adorned with hand-piped buttercream, delicate gold leaf details, or playful customized toppers.',
    startingPrice: 65,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&q=80&w=600',
    popular: true,
    flavors: ['Classic Vanilla', 'Double Chocolate Fudge', 'Pink Strawberry Confetti', 'Cookies & Cream'],
    sizes: ['6" Round (Serves 12-15)', '8" Round (Serves 20-25)'],
  },
  {
    id: 'treat-cupcakes',
    name: 'Floral Bouquet Cupcakes',
    category: 'Cupcakes',
    description: 'Elegant cupcakes featuring stunning, intricate buttercream piping mimicking English roses, hydrangeas, and peonies. Perfect as edible table centerpieces.',
    startingPrice: 30, // for a box of 6
    image: IMAGES.customCupcakes,
    popular: true,
    flavors: ['Vanilla Madagascar', 'Zesty Lemon', 'Mocha Espresso', 'Raspberry Rose'],
    sizes: ['Box of 6', 'Box of 12', 'Box of 24'],
  },
  {
    id: 'treat-brownies',
    name: 'Fudge Ganache Brownies',
    category: 'Brownies',
    description: 'Ultra-fudgy, dense chocolate brownies made with 70% dark Belgian chocolate, topped with a smooth chocolate ganache and a sprinkle of Maldon sea salt.',
    startingPrice: 22, // for a box of 8
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    popular: false,
    flavors: ['Sea Salt Fudgy Chocolate', 'Espresso Swirl', 'Walnut & Pecan Crunch', 'Salted Caramel Drizzle'],
    sizes: ['Box of 8', 'Box of 16'],
  },
  {
    id: 'treat-cookies',
    name: 'Hand-Painted Sugar Cookies',
    category: 'Cookies',
    description: 'Buttery, soft-baked sugar cookies coated in royal icing and meticulously hand-painted with delicate designs, gold luster dust, and floral details.',
    startingPrice: 25, // for a box of 10
    image: 'https://images.unsplash.com/photo-1558961309-dbdf000302fa?auto=format&fit=crop&q=80&w=600',
    popular: false,
    flavors: ['Classic Almond Butter', 'Lemon Zest Sugar', 'Vanilla Cardamom'],
    sizes: ['Box of 10', 'Box of 20'],
  },
  {
    id: 'treat-pastries',
    name: 'Golden Artisan Pastries',
    category: 'Pastries',
    description: 'Flaky, buttery French pastries, tarts, and pain au chocolat baked fresh using premium European butter for perfect airy layers.',
    startingPrice: 18,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=600',
    popular: false,
    flavors: ['Butter Croissant Classic', 'Pain au Chocolat', 'Almond Frangipane', 'Glazed Fruit Tartlet'],
    sizes: ['Assorted Box of 4', 'Assorted Box of 8'],
  },
  {
    id: 'treat-dessert-boxes',
    name: 'Signature Celebration Boxes',
    category: 'Dessert Boxes',
    description: 'A luxurious curated collection of our finest treats, containing artisan macarons, gourmet brownies, sugar cookies, and delicate meringue kisses.',
    startingPrice: 45,
    image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=600',
    popular: true,
    flavors: ['Pastel Spring Curated', 'Chocolate Lover Curated', 'High Tea Sampler'],
    sizes: ['Standard Box (Serves 4-6)', 'Grande Box (Serves 8-10)'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-wedding-1',
    category: 'Wedding Cakes',
    title: 'Ivory Cascade Wedding Cake',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'g-wedding-2',
    category: 'Wedding Cakes',
    title: 'Gold Leaf & Eucalyptus Custom Tier',
    image: IMAGES.customCake,
  },
  {
    id: 'g-birthday-1',
    category: 'Birthday Cakes',
    title: 'Pink Blossom Floral Cake',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'g-birthday-2',
    category: 'Birthday Cakes',
    title: 'Whimsical Confetti Birthday Cake',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'g-cupcakes-1',
    category: 'Cupcakes',
    title: 'English Garden Buttercream Bouquet',
    image: IMAGES.customCupcakes,
  },
  {
    id: 'g-cookies-1',
    category: 'Cookies',
    title: 'Hand-Painted Floral Bridal Cookies',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'g-brownies-1',
    category: 'Brownies',
    title: 'Gourmet Chocolate Fudge Slabs',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'g-tables-1',
    category: 'Dessert Tables',
    title: 'Dreamy Pastel Engagement Dessert Table',
    image: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=600',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Freshly Baked Daily',
    description: 'We do not freeze our treats. Everything is baked from scratch only upon order, guaranteeing maximum moisture and perfect flavor.',
    icon: 'Sparkles',
  },
  {
    title: 'Premium Quality Ingredients',
    description: 'We import Belgian chocolates, French cultured butter, organic Madagascar vanilla beans, and seasonal organic fruits for a luxurious taste.',
    icon: 'CheckCircle',
  },
  {
    title: 'Customized Designs',
    description: 'Every celebration is unique. Trisha works closely with you to tailor aesthetics, custom lettering, colors, and toppers to match your theme.',
    icon: 'Heart',
  },
  {
    title: 'Perfect for All Occasions',
    description: 'From intimate birthdays and bridal showers to grand weddings, corporate dessert boxes, and custom holiday gifting, we cover it all.',
    icon: 'Cake',
  },
  {
    title: 'Reliable Delivery',
    description: 'We provide temperature-controlled, secure hand-delivery straight to your venue or home, ensuring your delicate designs arrive pristine.',
    icon: 'Truck',
  },
  {
    title: 'Beautiful Presentation',
    description: 'Every order is wrapped in our custom luxury packaging with pastel pink satin ribbons, custom gift tags, and elegant brand detailing.',
    icon: 'Gift',
  },
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Charlotte Vance',
    rating: 5,
    comment: 'The cake Trisha made for our wedding was an absolute masterpiece! Not only was the hand-piped floral detail jaw-dropping, but the Madagascar Vanilla Bean flavor with raspberry filling was so light, moist, and delicious. Our guests are still raving about it!',
    date: 'June 20, 2026',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    tag: 'Wedding Cake',
  },
  {
    id: 'rev-2',
    name: 'Michael Thompson',
    rating: 5,
    comment: 'Ordered a custom box of floral cupcakes for my mother’s retirement party. They literally looked like a bouquet of real roses! The piping detail is pure artistry, and the flavor was perfectly balanced—not overly sweet. Highly recommend Freshly Baked by Trisha!',
    date: 'July 2, 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    tag: 'Floral Cupcakes',
  },
  {
    id: 'rev-3',
    name: 'Sophia Henderson',
    rating: 5,
    comment: 'The fudge ganache brownies and hand-painted cookies were a huge hit at our corporate celebration. The packaging was so premium with silk ribbons, and the brownies were incredibly rich and fudgy. Trisha was extremely professional and delivered right on time.',
    date: 'June 15, 2026',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    tag: 'Corporate Dessert Box',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How far in advance should I place my order?',
    answer: 'For custom celebration and wedding cakes, we recommend booking at least 2 to 4 weeks in advance, as our calendar fills up quickly. For smaller signature cakes, cupcakes, and dessert boxes, a 5 to 7-day notice is usually sufficient. Feel free to contact us for last-minute availability!',
  },
  {
    id: 'faq-2',
    question: 'Do you offer custom cake designs?',
    answer: 'Yes! Handcrafting custom cake designs is our specialty. Trisha collaborates closely with you to design a cake that fits your color scheme, event theme, and floral preferences. You can upload reference photos or describe your vision in our customizable order form.',
  },
  {
    id: 'faq-3',
    question: 'Do you provide delivery?',
    answer: 'We provide temperature-controlled hand-delivery for all custom cakes and dessert boxes within a 30-mile radius of our home bakery. Delivery fees are calculated based on distance. You can also opt for contactless, secure pickup from our location during scheduled business hours.',
  },
  {
    id: 'faq-4',
    question: 'Can I order for events and large dessert tables?',
    answer: 'Absolutely! We specialize in catering beautiful dessert tables for weddings, engagements, baby showers, gender reveals, birthdays, and corporate galas. We offer curated assortments of cupcakes, shooters, tarts, and macarons to match your aesthetic theme.',
  },
  {
    id: 'faq-5',
    question: 'What payment methods are accepted?',
    answer: 'We accept bank transfers, Venmo, PayPal, and all major credit cards. A 50% non-refundable deposit is required to secure your booking date, with the remaining balance due 3 days prior to delivery or pickup.',
  },
];

export const ORDERING_PROCESS = [
  {
    step: '01',
    title: 'Choose Your Dessert',
    description: 'Browse our menu of signature cakes, customized creations, cupcakes, cookies, or corporate dessert boxes.',
  },
  {
    step: '02',
    title: 'Customize Your Order',
    description: 'Select your preferred size, flavor profiles, customized lettering, colors, and upload inspiration reference images.',
  },
  {
    step: '03',
    title: 'Confirm Your Booking',
    description: 'Review the instant price estimate, fill out your pickup or delivery details, and submit your booking request to us.',
  },
  {
    step: '04',
    title: 'Enjoy Fresh Delivery',
    description: 'We bake your order fresh, package it in our premium silk-ribboned boxes, and deliver it safely right to your door!',
  },
];
