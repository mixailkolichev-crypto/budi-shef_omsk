/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  russianName: string;
  price: number;
  description: string;
  russianDescription: string;
  category: "catering" | "signature_hot" | "appetizer" | "dessert";
  categoryLabel: string;
  weight: string;
  tags: string[];
  image?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  role: string;
  text: string;
  date: string;
  tags: string[];
}

export interface Feature {
  id: string;
  title: string;
  russianTitle: string;
  description: string;
  russianDescription: string;
  iconName: string; // Dynamic Lucide icon key
  badge: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "hall" | "food" | "show";
  categoryLabel: string;
  url: string;
  description: string;
}

export interface Booking {
  id: string;
  fullName: string;
  phone: string;
  date: string;
  guestsCount: number;
  selectedTheme: string;
  selectedCateringPlan: string;
  cateringPricePerGuest: number;
  notes: string;
  calculatedTotal: number;
  createdAt: string;
}
