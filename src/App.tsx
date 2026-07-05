/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Flame, 
  Sparkles, 
  Ticket, 
  MapPin, 
  Phone, 
  Clock, 
  Globe, 
  Menu as MenuIcon, 
  X,
  Instagram,
  Compass,
  Star
} from "lucide-react";

import restaurantHallDark from "./assets/images/restaurant_hall_dark_1783262458928.jpg";

import OverviewSection from "./components/OverviewSection";
import MenuSection from "./components/MenuSection";
import FeaturesSection from "./components/FeaturesSection";
import GallerySection from "./components/GallerySection";
import ReviewsSection from "./components/ReviewsSection";
import BookingWizard from "./components/BookingWizard";
import { Booking } from "./types";

export default function App() {
  const [activeTab, setActiveTab] = useState<"overview" | "menu" | "features" | "gallery" | "reviews">("overview");
  const [language, setLanguage] = useState<"RU" | "EN">("RU");
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);
  const [isTicketOpen, setIsTicketOpen] = useState(false);

  // Check for existing bookings on mount
  useEffect(() => {
    const stored = localStorage.getItem("badi_chef_bookings");
    if (stored) {
      const bookings: Booking[] = JSON.parse(stored);
      if (bookings.length > 0) {
        // Grab the latest active reservation
        setActiveBooking(bookings[bookings.length - 1]);
      }
    }
  }, []);

  const handleBookingSuccess = (booking: Booking) => {
    setActiveBooking(booking);
    setIsBookingOpen(false);
    // Automatically trigger the ticket pass visualization modal
    setIsTicketOpen(true);
  };

  const handleCancelBooking = () => {
    if (window.confirm(language === "RU" ? "Вы уверены, что хотите отменить бронирование?" : "Are you sure you want to cancel this reservation?")) {
      localStorage.removeItem("badi_chef_bookings");
      setActiveBooking(null);
      setIsTicketOpen(false);
    }
  };

  // Translations
  const t = {
    brand: language === "RU" ? "Бади-шеф" : "Badi-chef",
    location: language === "RU" ? "Омск, Россия" : "Omsk, Russia",
    contactPhone: "+7 (999) 456-78-90",
    phoneLabel: language === "RU" ? "Заказать по телефону" : "Call to Reserve",
    workingHours: language === "RU" ? "По предварительной записи • Круглосуточно" : "Pre-booked slots • 24/7 Service",
    bookBtn: language === "RU" ? "Забронировать зал" : "Reserve Venue",
    activeTicketBanner: language === "RU" ? "У Вас есть активный VIP-пропуск" : "You have an active VIP Entry Pass",
    viewTicketBtn: language === "RU" ? "Показать билет" : "View Pass",
    cancelBookingBtn: language === "RU" ? "Отменить бронь" : "Cancel Booking",
    tabs: {
      overview: language === "RU" ? "Обзор" : "Overview",
      menu: language === "RU" ? "Меню" : "Menu",
      features: language === "RU" ? "Преимущества" : "Features",
      gallery: language === "RU" ? "Галерея" : "Gallery",
      reviews: language === "RU" ? "Отзывы" : "Reviews"
    },
    footerRights: language === "RU" ? "Все права защищены. Эксклюзивный формат." : "All rights reserved. Closed-doors format.",
    footerSlogan: language === "RU" ? "Шоу-кухня и абсолютная приватность в Омске" : "Culinary theater and total confidentiality in Omsk"
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col relative font-sans overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-amber-900/10 rounded-full blur-[130px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-zinc-800/15 rounded-full blur-[130px] pointer-events-none z-0"></div>

      {/* Dynamic Decor Elements */}
      <div className="absolute top-1/2 left-0 w-px h-64 bg-gradient-to-b from-transparent via-amber-500/20 to-transparent pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-0 w-px h-64 bg-gradient-to-b from-transparent via-zinc-500/20 to-transparent pointer-events-none z-0"></div>

      {/* Immersive background image with luxury dimmed overlays */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <img 
          src={restaurantHallDark} 
          alt="Badi-chef Premium Interior"
          className="w-full h-full object-cover opacity-25 scale-105 pointer-events-none filter blur-[2px]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/95 to-zinc-950/80 pointer-events-none" />
      </div>

      {/* Top Header Contact Bar */}
      <header className="relative z-40 bg-zinc-950/90 border-b border-zinc-900/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap justify-between items-center text-xs font-mono text-zinc-400 gap-y-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-500/90">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.location}</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-zinc-500">
              <Clock className="w-3.5 h-3.5 text-zinc-600" />
              <span>{t.workingHours}</span>
            </span>
          </div>

          <div className="flex items-center gap-6 ml-auto">
            <a 
              href={`tel:${t.contactPhone.replace(/[^0-9+]/g, '')}`}
              className="flex items-center gap-1.5 text-zinc-300 hover:text-amber-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>{t.contactPhone}</span>
            </a>

            {/* Premium Language Toggler Pill */}
            <div className="flex bg-zinc-900 border border-zinc-800/80 p-0.5 rounded-full items-center text-[10px]">
              <button 
                onClick={() => setLanguage("RU")}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${language === "RU" ? "bg-amber-500 text-zinc-950 font-bold" : "hover:text-zinc-200"}`}
              >
                RU
              </button>
              <button 
                onClick={() => setLanguage("EN")}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${language === "EN" ? "bg-amber-500 text-zinc-950 font-bold" : "hover:text-zinc-200"}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* Core Brand Header & Navigation Tab Bar */}
        <div className="border-t border-zinc-900/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
            {/* Logo area - rotated style matching the Elegant Dark theme */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-amber-500/50 flex items-center justify-center rounded-lg rotate-45 bg-zinc-900 shadow-lg shadow-amber-950/20">
                <span className="-rotate-45 font-serif text-lg font-bold text-amber-500">B</span>
              </div>
              <div className="leading-tight">
                <span className="font-serif text-lg tracking-widest uppercase font-bold text-zinc-100">
                  {t.brand}
                </span>
                <span className="block text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                  Private Hall & Catering
                </span>
              </div>
            </div>

            {/* Desktop Tabs menu - matching Elegant Dark styling */}
            <nav className="hidden lg:flex gap-8 items-center bg-zinc-900/50 border border-zinc-800 px-6 py-2.5 rounded-full backdrop-blur-md">
              {Object.entries(t.tabs).map(([tabKey, tabLabel]) => (
                <button
                  key={tabKey}
                  onClick={() => setActiveTab(tabKey as any)}
                  className={`text-xs font-mono tracking-widest uppercase transition-colors cursor-pointer ${
                    activeTab === tabKey 
                      ? "text-amber-500 font-bold" 
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {tabLabel}
                </button>
              ))}
            </nav>

            {/* CTA action trigger desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => setIsBookingOpen(true)}
                className="bg-amber-500 text-zinc-950 px-6 py-2.5 rounded-sm font-bold tracking-tighter hover:bg-amber-400 hover:scale-[1.02] transition-all uppercase text-xs cursor-pointer shadow-lg shadow-amber-950/10"
              >
                {t.bookBtn}
              </button>
            </div>

            {/* Hamburger trigger mobile */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-100"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu expanded */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-zinc-950 border-t border-zinc-900 overflow-hidden relative z-50 px-4 py-4 space-y-3"
            >
              {Object.entries(t.tabs).map(([tabKey, tabLabel]) => (
                <button
                  key={tabKey}
                  onClick={() => {
                    setActiveTab(tabKey as any);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg text-xs font-mono uppercase tracking-widest transition-all ${
                    activeTab === tabKey 
                      ? "bg-amber-500/10 border border-amber-500/20 text-amber-400 font-semibold" 
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {tabLabel}
                </button>
              ))}
              <div className="pt-2 border-t border-zinc-900">
                <button
                  onClick={() => {
                    setIsBookingOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-3 rounded-sm bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs uppercase tracking-tighter"
                >
                  {t.bookBtn}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Floating active ticket pill banner */}
      <AnimatePresence>
        {activeBooking && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-30 bg-amber-500/10 border-b border-amber-500/20 backdrop-blur-sm text-center py-2 px-4 flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs"
          >
            <span className="flex items-center gap-1.5 text-amber-400 font-serif font-semibold">
              <Ticket className="w-4 h-4" />
              {t.activeTicketBanner} ({activeBooking.id})
            </span>
            <div className="flex gap-2">
              <button 
                onClick={() => setIsTicketOpen(true)}
                className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded text-[10px] uppercase font-mono tracking-wider transition-colors cursor-pointer"
              >
                {t.viewTicketBtn}
              </button>
              <button 
                onClick={handleCancelBooking}
                className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-red-400 rounded text-[10px] uppercase font-mono tracking-wider transition-colors cursor-pointer"
              >
                {t.cancelBookingBtn}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Content Container */}
      <main className="flex-1 relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <OverviewSection 
              key="overview" 
              language={language} 
              onBookClick={() => setIsBookingOpen(true)} 
            />
          )}
          {activeTab === "menu" && (
            <MenuSection 
              key="menu" 
              language={language} 
              onBookClick={() => setIsBookingOpen(true)} 
            />
          )}
          {activeTab === "features" && (
            <FeaturesSection 
              key="features" 
              language={language} 
              onBookClick={() => setIsBookingOpen(true)} 
            />
          )}
          {activeTab === "gallery" && (
            <GallerySection 
              key="gallery" 
              language={language} 
            />
          )}
          {activeTab === "reviews" && (
            <ReviewsSection 
              key="reviews" 
              language={language} 
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer Area */}
      <footer className="relative z-10 bg-zinc-950/90 border-t border-zinc-900 py-8 sm:py-12 text-zinc-500 text-xs text-center font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex justify-center items-center gap-2">
            <span className="font-serif text-sm uppercase tracking-widest text-zinc-400">{t.brand}</span>
            <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span className="text-zinc-500">{t.location}</span>
          </div>

          <p className="text-[10px] text-zinc-600 font-light max-w-sm mx-auto">
            {t.footerSlogan}
          </p>

          <div className="pt-4 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-y-4 text-[10px] text-zinc-600">
            <span>&copy; 2026 {t.brand}. {t.footerRights}</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
              <a href="#" className="hover:text-amber-400 transition-colors flex items-center gap-1">
                <Compass className="w-3.5 h-3.5" />
                <span>2GIS</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Elegant Reservation modal wizard popup */}
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-zinc-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="w-full max-w-4xl my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <BookingWizard 
                language={language}
                onClose={() => setIsBookingOpen(false)}
                onBookingCreated={handleBookingSuccess}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Digital Ticket Modal Viewer */}
      <AnimatePresence>
        {isTicketOpen && activeBooking && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsTicketOpen(false)}
            className="fixed inset-0 z-100 bg-zinc-950/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-md my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Render ticket content card directly */}
              <div className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-amber-950/20 border-2 border-dashed border-amber-600/50 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                {/* Close absolute button */}
                <button 
                  onClick={() => setIsTicketOpen(false)}
                  className="absolute top-4 right-4 p-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full text-zinc-400 hover:text-zinc-100 cursor-pointer z-55"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Ticket cut-outs */}
                <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-r border-dashed border-amber-600/50" />
                <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-l border-dashed border-amber-600/50" />

                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-[10px] font-mono text-amber-400 font-semibold uppercase tracking-widest">
                    <Ticket className="w-3 h-3 text-amber-500" />
                    ACTIVE VIP ENTRY PASS
                  </div>
                  <div className="text-right">
                    <div className="font-serif text-sm text-zinc-300 font-semibold">Бади-шеф</div>
                    <div className="text-[9px] text-zinc-500 font-mono">Badi-chef Omsk</div>
                  </div>
                </div>

                <div className="text-center my-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-2">
                    <Star className="w-6 h-6 fill-current text-amber-500" />
                  </div>
                  <h3 className="font-serif text-lg tracking-wide text-zinc-100 font-bold">
                    {language === "RU" ? "ВАШ ПРОПУСК АКТИВЕН" : "YOUR VIP PASS IS ACTIVE"}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 font-sans">
                    {language === "RU" ? "Сохраняйте этот экран для входа на закрытый вечер" : "Present this screen to your personal host at the entrance"}
                  </p>
                </div>

                <div className="space-y-3 border-t border-b border-dashed border-zinc-800 py-5 text-xs font-mono">
                  <div className="grid grid-cols-2 gap-y-3">
                    <div>
                      <span className="block text-zinc-500 text-[10px] uppercase">
                        {language === "RU" ? "Номер брони" : "Reservation ID"}
                      </span>
                      <span className="text-amber-400 font-bold">{activeBooking.id}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-zinc-500 text-[10px] uppercase">
                        {language === "RU" ? "Дата проведения" : "Scheduled Date"}
                      </span>
                      <span className="text-zinc-200">{activeBooking.date}</span>
                    </div>
                    <div>
                      <span className="block text-zinc-500 text-[10px] uppercase">
                        {language === "RU" ? "VIP-гость" : "VIP Pass Holder"}
                      </span>
                      <span className="text-zinc-200 truncate block max-w-[160px]">{activeBooking.fullName}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-zinc-500 text-[10px] uppercase">
                        {language === "RU" ? "Персон" : "Guests Count"}
                      </span>
                      <span className="text-zinc-200">{activeBooking.guestsCount}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-800 grid grid-cols-2 gap-y-1">
                    <div>
                      <span className="block text-zinc-500 text-[9px] uppercase">
                        {language === "RU" ? "Кухня" : "Culinary Plan"}
                      </span>
                      <span className="text-zinc-300 capitalize">{activeBooking.selectedCateringPlan} Plan</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-zinc-500 text-[9px] uppercase">
                        {language === "RU" ? "Шоу-программа" : "Show Theme"}
                      </span>
                      <span className="text-zinc-300 capitalize">{activeBooking.selectedTheme} Show</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-850 flex justify-between items-center">
                    <span className="text-zinc-500 text-[10px] uppercase">
                      {language === "RU" ? "Оценочный бюджет" : "Estimated Budget"}
                    </span>
                    <span className="text-amber-400 font-bold font-serif text-sm">
                      {activeBooking.calculatedTotal.toLocaleString()} ₽
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-sans">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    <span>Omsk, Russia</span>
                  </div>
                  <div className="bg-zinc-200 p-1 rounded flex items-center justify-center">
                    <div className="w-10 h-10 flex flex-col justify-between gap-0.5">
                      <div className="flex justify-between gap-0.5">
                        <div className="w-2.5 h-2.5 bg-zinc-950" />
                        <div className="w-2.5 h-2.5 bg-zinc-950" />
                        <div className="w-2.5 h-2.5 bg-zinc-950" />
                      </div>
                      <div className="flex justify-between gap-0.5">
                        <div className="w-2 h-2 bg-zinc-950" />
                        <div className="w-3 h-2 bg-zinc-950" />
                        <div className="w-2 h-2 bg-zinc-950" />
                      </div>
                      <div className="flex justify-between gap-0.5">
                        <div className="w-2.5 h-2.5 bg-zinc-950" />
                        <div className="w-1.5 h-1.5 bg-zinc-950" />
                        <div className="w-2.5 h-2.5 bg-zinc-950" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Barcode */}
                <div className="mt-6 flex flex-col items-center">
                  <div className="w-full h-6 flex justify-center items-stretch gap-0.5 overflow-hidden opacity-35">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <div 
                        key={i} 
                        className="bg-zinc-100" 
                        style={{ width: `${(i % 3 === 0 ? 3 : (i % 2 === 0 ? 1 : 2))}px` }} 
                      />
                    ))}
                  </div>
                  <span className="text-[8px] font-mono text-zinc-600 mt-1 tracking-widest">{activeBooking.id}-VIP</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
