/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, 
  Users, 
  Flame, 
  ShieldCheck, 
  Phone, 
  User, 
  Sparkles, 
  Check, 
  ChevronRight, 
  AlertCircle, 
  Clock, 
  Receipt,
  Ticket,
  MapPin,
  X,
  CreditCard
} from "lucide-react";
import { Booking } from "../types";

interface BookingWizardProps {
  language: "RU" | "EN";
  onClose?: () => void;
  onBookingCreated?: (booking: Booking) => void;
}

export default function BookingWizard({ language, onClose, onBookingCreated }: BookingWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [guestsCount, setGuestsCount] = useState(6);
  const [selectedTheme, setSelectedTheme] = useState("flambe");
  const [selectedCateringPlan, setSelectedCateringPlan] = useState("seafood");
  const [notes, setNotes] = useState("");
  const [validationError, setValidationError] = useState("");
  const [completedBooking, setCompletedBooking] = useState<Booking | null>(null);

  // Dynamic values in Rubles (₽)
  const showFees: Record<string, number> = {
    flambe: 12000,
    molecular: 15000,
    siberian: 18000,
    none: 0
  };

  const cateringPrices: Record<string, number> = {
    seafood: 4500,
    meat: 4200,
    bespoke: 6000
  };

  const baseHallRent = 15000; // Waived if total catering exceeds 40,000 ₽

  const currentCateringPrice = cateringPrices[selectedCateringPlan];
  const totalCateringCost = currentCateringPrice * guestsCount;
  const isHallRentWaived = totalCateringCost >= 40000;
  const actualHallRent = isHallRentWaived ? 0 : baseHallRent;
  const selectedShowFee = showFees[selectedTheme];
  const grandTotal = totalCateringCost + actualHallRent + selectedShowFee;

  // Set default date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split("T")[0]);
  }, []);

  const handleNextStep = () => {
    if (step === 1) {
      if (!date) {
        setValidationError(language === "RU" ? "Пожалуйста, выберите дату события." : "Please select an event date.");
        return;
      }
      setValidationError("");
      setStep(2);
    } else if (step === 2) {
      if (!fullName.trim()) {
        setValidationError(language === "RU" ? "Введите ваше имя." : "Please enter your name.");
        return;
      }
      if (!phone.trim()) {
        setValidationError(language === "RU" ? "Введите контактный телефон." : "Please enter your phone number.");
        return;
      }
      setValidationError("");
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    setValidationError("");
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newBooking: Booking = {
      id: "BC-" + Math.floor(100000 + Math.random() * 900000),
      fullName,
      phone,
      date,
      guestsCount,
      selectedTheme,
      selectedCateringPlan,
      cateringPricePerGuest: currentCateringPrice,
      notes,
      calculatedTotal: grandTotal,
      createdAt: new Date().toLocaleDateString(language === "RU" ? "ru-RU" : "en-US")
    };

    // Save to localStorage
    const existing = localStorage.getItem("badi_chef_bookings");
    const list = existing ? JSON.parse(existing) : [];
    list.push(newBooking);
    localStorage.setItem("badi_chef_bookings", JSON.stringify(list));

    setCompletedBooking(newBooking);
    if (onBookingCreated) {
      onBookingCreated(newBooking);
    }
  };

  // Translations
  const t = {
    title: language === "RU" ? "Эксклюзивное бронирование заведения" : "Exclusive Venue Reservation",
    subtitle: language === "RU" ? "Весь ресторан Badi-chef закрывается специально для вас" : "The entire Badi-chef venue is reserved solely for your party",
    step1: language === "RU" ? "1. Формат и дата" : "1. Format & Date",
    step2: language === "RU" ? "2. Контакты и детали" : "2. Details & Contact",
    step3: language === "RU" ? "3. Подтверждение" : "3. Confirmation",
    guestsLabel: language === "RU" ? "Количество гостей" : "Number of Guests",
    guestsSub: language === "RU" ? "Вместимость зала до 25 персон" : "Maximum venue capacity: 25 persons",
    dateLabel: language === "RU" ? "Желаемая дата проведения" : "Desired Event Date",
    cateringLabel: language === "RU" ? "Гастрономическая программа" : "Gastronomic Catering Plan",
    seafoodName: language === "RU" ? "Морской Бриз (4,500 ₽/чел)" : "Seafood Breeze (4,500 ₽/guest)",
    meatName: language === "RU" ? "Мясной Пир (4,200 ₽/чел)" : "Meat Feast (4,200 ₽/guest)",
    bespokeName: language === "RU" ? "Индивидуальный сет (от 6,000 ₽/чел)" : "Bespoke Chef Selection (from 6,000 ₽/guest)",
    showLabel: language === "RU" ? "Интерактивное шеф-шоу" : "Interactive Culinary Show",
    flambeName: language === "RU" ? "Фламбе-Шоу с огнем (+12,000 ₽)" : "Flambe Fire Show (+12,000 ₽)",
    molecularName: language === "RU" ? "Молекулярный театр (+15,000 ₽)" : "Molecular Culinary Theater (+15,000 ₽)",
    siberianName: language === "RU" ? "Сибирская Охота под копчением (+18,000 ₽)" : "Smoked Siberian Feast (+18,000 ₽)",
    noShow: language === "RU" ? "Без живого шоу" : "Standard Private Dining (No Show)",
    namePlaceholder: language === "RU" ? "Ваше имя и фамилия" : "Your Full Name",
    phonePlaceholder: language === "RU" ? "Контактный телефон" : "Contact Phone Number",
    notesLabel: language === "RU" ? "Особые пожелания (аллергии, приватность, музыка)" : "Special Requests (allergies, total privacy level, music)",
    notesPlaceholder: language === "RU" ? "Например: требуется абсолютная анонимность гостей, без съемок." : "e.g., require complete offline anonymity, no smartphone filming.",
    backBtn: language === "RU" ? "Назад" : "Back",
    nextBtn: language === "RU" ? "Продолжить" : "Continue",
    bookBtn: language === "RU" ? "Зарезервировать зал Badi-chef" : "Reserve Badi-chef Hall",
    estimationTitle: language === "RU" ? "Детализация бюджета" : "Budget Estimation",
    cateringCost: language === "RU" ? "Гастрономический сет" : "Gastronomic Catering",
    hallRent: language === "RU" ? "Аренда всего зала" : "Exclusive Venue Hire",
    showCooking: language === "RU" ? "Шоу шеф-повара" : "Chef Live Performance",
    rentWaived: language === "RU" ? "Бесплатно (при банкетном счете > 40,000 ₽)" : "Waived (Catering bill exceeds 40,000 ₽)",
    grandTotalLabel: language === "RU" ? "Итоговая сумма" : "Estimated Grand Total",
    successTitle: language === "RU" ? "ЗАЛ УСПЕШНО ЗАБРОНИРОВАН!" : "VENUE SUCCESSFULLY RESERVED!",
    successSub: language === "RU" ? "Ваш цифровой пропуск на закрытое мероприятие" : "Your digital pass to the private gastronomic event",
    ticketID: language === "RU" ? "Номер брони" : "Reservation ID",
    ticketHolder: language === "RU" ? "Владелец VIP-пропуска" : "VIP Pass Holder",
    ticketDate: language === "RU" ? "Дата проведения" : "Scheduled Date",
    ticketGuests: language === "RU" ? "Персон" : "Guests Count",
    ticketShow: language === "RU" ? "Шоу-программа" : "Show Theme",
    ticketCatering: language === "RU" ? "Кухня" : "Culinary Plan",
    ticketWarning: language === "RU" ? "Наш управляющий Дмитрий свяжется с вами в течение 15 минут для подтверждения сценария." : "Our host Dmitry will call you within 15 minutes to coordinate the bespoke scenario.",
    closeBtn: language === "RU" ? "Закрыть пропуск" : "Close Pass",
    averageBill: language === "RU" ? "Средний чек от 2,500 ₽" : "Average check from 2,500 ₽"
  };

  return (
    <div className="max-w-4xl mx-auto bg-zinc-950/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-lg">
      <div className="p-6 sm:p-8 bg-gradient-to-b from-amber-950/20 to-transparent border-b border-zinc-900 flex justify-between items-center">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-amber-400 tracking-wide font-bold">{t.title}</h2>
          <p className="text-xs text-zinc-400 mt-1">{t.subtitle}</p>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-zinc-900 transition-colors text-zinc-400 hover:text-zinc-100"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!completedBooking ? (
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stepper Header */}
              <div className="flex justify-between items-center bg-zinc-900/50 p-2 rounded-lg text-xs font-mono border border-zinc-800/50">
                <span className={`px-2 py-1 rounded ${step === 1 ? "bg-amber-500/20 text-amber-400 font-semibold" : "text-zinc-500"}`}>
                  {t.step1}
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-700" />
                <span className={`px-2 py-1 rounded ${step === 2 ? "bg-amber-500/20 text-amber-400 font-semibold" : "text-zinc-500"}`}>
                  {t.step2}
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-700" />
                <span className={`px-2 py-1 rounded ${step === 3 ? "bg-amber-500/20 text-amber-400 font-semibold" : "text-zinc-500"}`}>
                  {t.step3}
                </span>
              </div>

              {validationError && (
                <div className="p-3 bg-red-950/40 border border-red-900/50 rounded-lg text-red-200 text-sm flex items-center gap-2 font-sans">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* Step 1: Format & Date */}
              {step === 1 && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  {/* Guests Selector */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-baseline">
                      <label className="text-sm font-serif text-zinc-200 flex items-center gap-2">
                        <Users className="w-4 h-4 text-amber-500" />
                        {t.guestsLabel}
                      </label>
                      <span className="font-mono text-xl text-amber-400 font-bold">{guestsCount}</span>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-sans italic">{t.guestsSub}</p>
                    <div className="flex items-center gap-4">
                      <button 
                        type="button" 
                        onClick={() => setGuestsCount(Math.max(2, guestsCount - 1))}
                        className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold hover:bg-zinc-800 hover:text-amber-400 transition-colors"
                      >
                        -
                      </button>
                      <input 
                        type="range" 
                        min="2" 
                        max="25" 
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(Number(e.target.value))}
                        className="flex-1 accent-amber-500 h-1.5 bg-zinc-900 rounded-lg appearance-none cursor-pointer"
                      />
                      <button 
                        type="button" 
                        onClick={() => setGuestsCount(Math.min(25, guestsCount + 1))}
                        className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold hover:bg-zinc-800 hover:text-amber-400 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Date Selector */}
                  <div className="space-y-2">
                    <label className="text-sm font-serif text-zinc-200 flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-amber-500" />
                      {t.dateLabel}
                    </label>
                    <input 
                      type="date" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-zinc-100 font-mono focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  {/* Catering Plan */}
                  <div className="space-y-3">
                    <label className="text-sm font-serif text-zinc-200 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      {t.cateringLabel}
                    </label>
                    <div className="space-y-2">
                      {[
                        { id: "seafood", name: t.seafoodName, desc: language === "RU" ? "Морские деликатесы премиум класса." : "Premium oceanic treats & raw bar selections." },
                        { id: "meat", name: t.meatName, desc: language === "RU" ? "Мясное разнообразие, сочные премиальные стейки." : "Signature steak cuts, smoked meats & gourmet Altai lamb." },
                        { id: "bespoke", name: t.bespokeName, desc: language === "RU" ? "Индивидуальная проработка шефом под ваши капризы." : "Bespoke fine-dining multi-course crafted individually." }
                      ].map((plan) => (
                        <div 
                          key={plan.id}
                          onClick={() => setSelectedCateringPlan(plan.id)}
                          className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                            selectedCateringPlan === plan.id 
                              ? "bg-amber-950/20 border-amber-500/80 shadow-inner" 
                              : "bg-zinc-900/40 border-zinc-900 hover:border-zinc-800"
                          }`}
                        >
                          <div className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${
                            selectedCateringPlan === plan.id ? "border-amber-500" : "border-zinc-600"
                          }`}>
                            {selectedCateringPlan === plan.id && <div className="w-2 h-2 bg-amber-500 rounded-full" />}
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-zinc-100">{plan.name}</div>
                            <div className="text-xs text-zinc-400 mt-1">{plan.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Contact & Live Show */}
              {step === 2 && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  {/* Chef Show selection */}
                  <div className="space-y-3">
                    <label className="text-sm font-serif text-zinc-200 flex items-center gap-2">
                      <Flame className="w-4 h-4 text-amber-500" />
                      {t.showLabel}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        { id: "flambe", name: t.flambeName },
                        { id: "molecular", name: t.molecularName },
                        { id: "siberian", name: t.siberianName },
                        { id: "none", name: t.noShow }
                      ].map((showOpt) => (
                        <div 
                          key={showOpt.id}
                          onClick={() => setSelectedTheme(showOpt.id)}
                          className={`p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                            selectedTheme === showOpt.id 
                              ? "bg-amber-950/20 border-amber-500/80 text-amber-400 font-semibold" 
                              : "bg-zinc-900/40 border-zinc-900 hover:border-zinc-800 text-zinc-300"
                          }`}
                        >
                          {showOpt.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs text-zinc-400 flex items-center gap-1.5">
                        <User className="w-3 h-3 text-amber-500" />
                        {language === "RU" ? "Ваше Имя" : "Your Name"}
                      </label>
                      <input 
                        type="text" 
                        placeholder={t.namePlaceholder}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs text-zinc-400 flex items-center gap-1.5">
                        <Phone className="w-3 h-3 text-amber-500" />
                        {language === "RU" ? "Номер телефона" : "Phone Number"}
                      </label>
                      <input 
                        type="tel" 
                        placeholder={t.phonePlaceholder}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-100 font-mono focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3 text-amber-500" />
                      {t.notesLabel}
                    </label>
                    <textarea 
                      rows={3}
                      placeholder={t.notesPlaceholder}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 3: Confirmation and summary */}
              {step === 3 && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="p-4 rounded-xl bg-amber-950/10 border border-amber-900/30 text-zinc-200 text-sm space-y-3 font-sans">
                    <div className="font-serif font-bold text-amber-400 text-base flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-amber-500" />
                      {language === "RU" ? "Индивидуальные гарантии приватности" : "Premium Privacy & Security Assured"}
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {language === "RU" 
                        ? "Мы гарантируем закрытый статус вашего визита. Никакие данные о бронировании и составе гостей не подлежат огласке. Персонал подпишет NDA при необходимости."
                        : "We guarantee 100% closed-doors offline status. Guests' list and timeline details are strictly confidential. Staff will execute custom NDAs if required."}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-mono uppercase text-zinc-500 tracking-wider">
                      {language === "RU" ? "Итоговые параметры Вашего вечера" : "Your Evening Blueprint"}
                    </h4>
                    <div className="bg-zinc-900/60 rounded-xl p-4 border border-zinc-800 text-sm space-y-2">
                      <div className="flex justify-between border-b border-zinc-800 pb-2">
                        <span className="text-zinc-400">{language === "RU" ? "Дата события:" : "Date:"}</span>
                        <span className="font-mono text-zinc-100">{date}</span>
                      </div>
                      <div className="flex justify-between border-b border-zinc-800 pb-2">
                        <span className="text-zinc-400">{language === "RU" ? "Гости:" : "Guests:"}</span>
                        <span className="text-zinc-100">{guestsCount} {language === "RU" ? "персон" : "persons"}</span>
                      </div>
                      <div className="flex justify-between border-b border-zinc-800 pb-2">
                        <span className="text-zinc-400">{language === "RU" ? "Сет меню:" : "Catering set:"}</span>
                        <span className="text-zinc-100 capitalize">{selectedCateringPlan} Plan</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-400">{language === "RU" ? "Шоу шефа:" : "Live chef show:"}</span>
                        <span className="text-zinc-100 capitalize">{selectedTheme} Show</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Navigation Actions */}
              <div className="pt-4 border-t border-zinc-900 flex justify-between items-center">
                {step > 1 ? (
                  <button 
                    type="button" 
                    onClick={handlePrevStep}
                    className="px-5 py-2.5 rounded-sm border border-zinc-800 text-xs text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 transition-colors uppercase font-mono cursor-pointer"
                  >
                    {t.backBtn}
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button 
                    type="button" 
                    onClick={handleNextStep}
                    className="bg-amber-500 text-zinc-950 px-6 py-2.5 rounded-sm font-bold tracking-tighter hover:bg-amber-400 hover:scale-[1.02] transition-all uppercase text-xs cursor-pointer flex items-center gap-1.5 shadow-lg shadow-amber-950/20"
                  >
                    {t.nextBtn}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button 
                    type="button"
                    onClick={handleSubmit}
                    className="bg-amber-500 text-zinc-950 px-6 py-2.5 rounded-sm font-bold tracking-tighter hover:bg-amber-400 hover:scale-[1.02] transition-all uppercase text-xs cursor-pointer flex items-center gap-1.5 shadow-lg shadow-amber-950/20"
                  >
                    <Sparkles className="w-4 h-4" />
                    {t.bookBtn}
                  </button>
                )}
              </div>
            </div>

            {/* Price Calculator Sidebar */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-xl p-5 sm:p-6 space-y-6 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-base text-zinc-200 border-b border-zinc-800 pb-3 flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-amber-500" />
                  {t.estimationTitle}
                </h3>

                <div className="space-y-4 mt-4 text-xs font-sans">
                  {/* Catering calculation row */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-zinc-300">
                      <span>{t.cateringCost}</span>
                      <span className="font-mono text-zinc-100">
                        {totalCateringCost.toLocaleString()} ₽
                      </span>
                    </div>
                    <div className="text-[10px] text-zinc-500">
                      {guestsCount} × {currentCateringPrice.toLocaleString()} ₽
                    </div>
                  </div>

                  {/* Hall rent row */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-zinc-300">
                      <span>{t.hallRent}</span>
                      <span className={`font-mono ${isHallRentWaived ? "text-emerald-500 font-semibold" : "text-zinc-100"}`}>
                        {isHallRentWaived ? "0 ₽" : `${baseHallRent.toLocaleString()} ₽`}
                      </span>
                    </div>
                    <div className="text-[10px] text-zinc-500">
                      {isHallRentWaived ? t.rentWaived : `${language === "RU" ? "Базовый тариф за вечер" : "Standard hall fee for bookings < 40,000 ₽"}`}
                    </div>
                  </div>

                  {/* Chef live show row */}
                  {selectedTheme !== "none" && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-zinc-300">
                        <span>{t.showCooking}</span>
                        <span className="font-mono text-zinc-100">
                          +{selectedShowFee.toLocaleString()} ₽
                        </span>
                      </div>
                      <div className="text-[10px] text-zinc-500">
                        {language === "RU" ? "Эксклюзивный перформанс шефа" : "Bespoke show production fee"}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Estimated Grand Total card */}
              <div className="pt-4 border-t border-zinc-800 mt-6">
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">{t.grandTotalLabel}</div>
                <div className="text-2xl font-serif text-amber-400 font-bold tracking-tight mt-1">
                  {grandTotal.toLocaleString()} <span className="text-lg">₽</span>
                </div>
                <div className="text-[10px] text-zinc-500 font-sans mt-2 italic">
                  {t.averageBill}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* VIP Digitized Ticket Render after Successful Booking */
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 sm:p-8"
          >
            {/* Ticket Canvas Wrapper */}
            <div className="max-w-md mx-auto bg-gradient-to-br from-zinc-950 via-zinc-900 to-amber-950/20 border-2 border-dashed border-amber-600/50 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
              {/* Ticket Corner Circles for authentic physical voucher aesthetic */}
              <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-r border-dashed border-amber-600/50" />
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border-l border-dashed border-amber-600/50" />

              {/* VIP Branding badge */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-[10px] font-mono text-amber-400 font-semibold uppercase tracking-widest">
                  <Ticket className="w-3 h-3 text-amber-500" />
                  VIP ENTRY PASS
                </div>
                <div className="text-right">
                  <div className="font-serif text-sm text-zinc-300 font-semibold">Бади-шеф</div>
                  <div className="text-[9px] text-zinc-500 font-mono">Badi-chef Omsk</div>
                </div>
              </div>

              {/* Header */}
              <div className="text-center my-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-2">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg tracking-wide text-zinc-100 font-bold">{t.successTitle}</h3>
                <p className="text-xs text-zinc-400 mt-1 font-sans">{t.successSub}</p>
              </div>

              {/* Ticket Details */}
              <div className="space-y-3 border-t border-b border-dashed border-zinc-800 py-5 text-xs font-mono">
                <div className="grid grid-cols-2 gap-y-3">
                  <div>
                    <span className="block text-zinc-500 text-[10px] uppercase">{t.ticketID}</span>
                    <span className="text-amber-400 font-bold">{completedBooking.id}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-zinc-500 text-[10px] uppercase">{t.ticketDate}</span>
                    <span className="text-zinc-200">{completedBooking.date}</span>
                  </div>
                  <div>
                    <span className="block text-zinc-500 text-[10px] uppercase">{t.ticketHolder}</span>
                    <span className="text-zinc-200 truncate block max-w-[160px]">{completedBooking.fullName}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-zinc-500 text-[10px] uppercase">{t.ticketGuests}</span>
                    <span className="text-zinc-200">{completedBooking.guestsCount}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800 grid grid-cols-2 gap-y-1">
                  <div>
                    <span className="block text-zinc-500 text-[9px] uppercase">{t.ticketCatering}</span>
                    <span className="text-zinc-300 capitalize">{completedBooking.selectedCateringPlan} Set</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-zinc-500 text-[9px] uppercase">{t.ticketShow}</span>
                    <span className="text-zinc-300 capitalize">{completedBooking.selectedTheme} Show</span>
                  </div>
                </div>
              </div>

              {/* QR Code Placeholder and location info */}
              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-sans">
                  <MapPin className="w-3 h-3 text-amber-500" />
                  <span>Omsk, Russia</span>
                </div>
                <div className="bg-zinc-200 p-1.5 rounded-lg flex items-center justify-center shadow-lg">
                  {/* Styled fake QR code lines */}
                  <div className="w-12 h-12 flex flex-col justify-between gap-0.5">
                    <div className="flex justify-between gap-0.5">
                      <div className="w-3 h-3 bg-zinc-950 border border-zinc-200" />
                      <div className="w-3 h-3 bg-zinc-950" />
                      <div className="w-3 h-3 bg-zinc-950 border border-zinc-200" />
                    </div>
                    <div className="flex justify-between gap-0.5">
                      <div className="w-2 h-2 bg-zinc-950" />
                      <div className="w-4 h-3 bg-zinc-950" />
                      <div className="w-2 h-2 bg-zinc-950" />
                    </div>
                    <div className="flex justify-between gap-0.5">
                      <div className="w-3 h-3 bg-zinc-950 border border-zinc-200" />
                      <div className="w-2 h-2 bg-zinc-950" />
                      <div className="w-3 h-3 bg-zinc-950 border border-zinc-200" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Barcode line at bottom */}
              <div className="mt-6 flex flex-col items-center">
                <div className="w-full h-8 flex justify-center items-stretch gap-0.5 overflow-hidden opacity-30">
                  {Array.from({ length: 42 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="bg-zinc-100" 
                      style={{ width: `${(i % 3 === 0 ? 3 : (i % 2 === 0 ? 1 : 2))}px` }} 
                    />
                  ))}
                </div>
                <span className="text-[8px] font-mono text-zinc-600 mt-1 tracking-widest">{completedBooking.id}-VIP-CONFIRM</span>
              </div>
            </div>

            <p className="text-xs text-center text-zinc-400 mt-6 max-w-sm mx-auto leading-relaxed">
              {t.ticketWarning}
            </p>

            <div className="mt-6 flex justify-center">
              <button 
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:text-amber-400 text-xs text-zinc-300 font-semibold transition-colors cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
