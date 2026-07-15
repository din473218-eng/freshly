/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Treat {
  id: string;
  name: string;
  category: 'Cakes' | 'Cupcakes' | 'Brownies' | 'Cookies' | 'Pastries' | 'Dessert Boxes';
  description: string;
  startingPrice: number;
  image: string;
  popular: boolean;
  flavors?: string[];
  sizes?: string[];
}

export interface GalleryItem {
  id: string;
  category: 'Wedding Cakes' | 'Birthday Cakes' | 'Cupcakes' | 'Cookies' | 'Brownies' | 'Dessert Tables' | 'Seasonal Specials';
  title: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
  tag: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface OrderFormState {
  treatId: string;
  treatName: string;
  flavor: string;
  size: string;
  lettering: string;
  quantity: number;
  deliveryDate: string;
  deliveryMethod: 'pickup' | 'delivery';
  specialInstructions: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
}
