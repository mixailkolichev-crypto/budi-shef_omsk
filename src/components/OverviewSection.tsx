/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Star, Shield, Flame, Compass, Users } from "lucide-react";

interface OverviewProps {
  language: "RU" | "EN";
  onBookClick: () => void;
  key?: string;
}

export default function OverviewSection({ language, onBookClick }: OverviewProps) {
  const t = {
    badge: language === "RU" ? "ПЕРВЫЙ ЗАКРЫТЫЙ VIP-ФОРМАТ В ОМСКЕ" : "FIRST PRIVATE VIP DINING IN OMSK",
    title: language === "RU" ? "Бади-шеф" : "Badi-chef",
    tagline: language === "RU" ? "Ресторан, который закрывается лично для Вас" : "A luxury restaurant reserved exclusively for you",
    desc: language === "RU" 
      ? "Уникальное пространство в Омске, где отсутствуют посторонние лица. Весь ресторанный комплекс, интерактивная кухня и команда поваров работают исключительно на ваше мероприятие. Идеальная конфиденциальность, шоу-подача от шефа и авторское кулинарное искусство."
      : "A singular luxury format in Omsk, Russia, where the entire venue is reserved exclusively for one company or party at a time. Enjoy a private VIP atmosphere, interactive live show cooking by Chef Sergey, impeccable synchronized service, and premium-class catering.",
    cta: language === "RU" ? "Зарезервировать весь ресторан" : "Book Exclusive Venue Now",
    ratingLabel: language === "RU" ? "4.3 на основе 18 отзывов Омска" : "4.3 based on 18 Omsk ratings",
    averageBill: language === "RU" ? "Средний чек от 2,500 ₽" : "Average check from 2,500 ₽",
    conceptTitle: language === "RU" ? "В чем философия?" : "The Philosophy",
    philosophy1: language === "RU" ? "Без посторонних глаз" : "Total Solitude",
    philosophy1Desc: language === "RU" ? "Ни одного чужого человека. Только ваши близкие, коллеги или партнеры." : "Not a single stranger. Only your friends, colleagues, or loved ones.",
    philosophy2: language === "RU" ? "Шоу-кухня" : "Gastronomic Theater",
    philosophy2Desc: language === "RU" ? "Шеф готовит изысканные блюда прямо перед вами, превращая ужин в захватывающее шоу." : "Our chef prepares gourmet courses right in front of you, turning dining into a show.",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6 }}
      className="space-y-12 sm:space-y-16"
    >
      {/* Hero Visual Block */}
      <div className="relative rounded-2xl overflow-hidden border border-zinc-900 bg-zinc-900/40 backdrop-blur-md p-8 sm:p-12 md:p-16 flex flex-col justify-between min-h-[460px] md:min-h-[520px]">
        {/* Subtle decorative gold-amber glow behind the hero */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-600/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Content */}
        <div className="max-w-2xl space-y-6 relative z-10">
          {/* Rating / Badge Row */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-[10px] font-mono text-amber-400 font-semibold tracking-widest uppercase">
              <Compass className="w-3.5 h-3.5 text-amber-500" />
              {t.badge}
            </div>

            <div className="flex items-center gap-1.5 bg-zinc-900/85 border border-zinc-800/80 px-2.5 py-1 rounded-full">
              <div className="flex text-amber-400 text-xs">
                <span>★</span><span>★</span><span>★</span><span>★</span><span className="text-zinc-700">★</span>
              </div>
              <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">Rating 4.3</span>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-zinc-100 font-bold">
              Private. <br /> <span className="italic text-amber-500/90 font-light">Exclusive.</span> <br /> Impeccable.
            </h1>
            <p className="font-mono text-xs tracking-widest text-amber-500 uppercase mt-4">
              {t.tagline}
            </p>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans font-light max-w-xl">
            {t.desc}
          </p>

          {/* Pricing, Location and CTA */}
          <div className="pt-4 flex flex-wrap items-center gap-x-12 gap-y-6">
            <button 
              onClick={onBookClick}
              className="bg-amber-500 text-zinc-950 px-8 py-4 rounded-sm font-bold tracking-tighter hover:bg-amber-400 hover:scale-[1.02] transition-all uppercase text-xs cursor-pointer shadow-lg shadow-amber-950/20"
            >
              {t.cta}
            </button>

            <div className="flex items-center gap-10">
              <div>
                <div className="text-2xl font-serif text-amber-500 italic">2,500 ₽</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">{t.averageBill}</div>
              </div>
              <div className="h-10 w-px bg-zinc-800"></div>
              <div>
                <div className="text-2xl font-serif text-zinc-100 tracking-tight">{language === "RU" ? "Омск, Россия" : "Omsk, Russia"}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">{language === "RU" ? "Элитная локация" : "Elite Private Location"}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Meta Details of Hero */}
        <div className="mt-8 pt-8 border-t border-zinc-900/60 flex flex-wrap gap-x-12 gap-y-4 text-xs font-mono text-zinc-400 relative z-10">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-amber-500" />
            <span>{language === "RU" ? "Закрытые группы: от 2 до 25 человек" : "Private Gatherings: 2 to 25 guests"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500" />
            <span>{language === "RU" ? "Премиум кейтеринг" : "Premium Catering"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-500" />
            <span>{language === "RU" ? "Полная конфиденциальность" : "Guaranteed Anonymity"}</span>
          </div>
        </div>
      </div>

      {/* Philosophy Section */}
      <div className="space-y-6">
        <h2 className="font-serif text-2xl sm:text-3xl text-zinc-200 tracking-wide font-semibold text-center">
          {t.conceptTitle}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-zinc-900/30 border border-zinc-850 p-6 rounded-2xl flex items-start gap-4 hover:border-zinc-800 transition-colors">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-zinc-200 font-medium">{t.philosophy1}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-sans font-light leading-relaxed">
                {t.philosophy1Desc}
              </p>
            </div>
          </div>

          <div className="bg-zinc-900/30 border border-zinc-850 p-6 rounded-2xl flex items-start gap-4 hover:border-zinc-800 transition-colors">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-zinc-200 font-medium">{t.philosophy2}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-2 font-sans font-light leading-relaxed">
                {t.philosophy2Desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
