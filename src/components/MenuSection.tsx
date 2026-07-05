/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MENU_ITEMS } from "../data";
import { CometCard } from "./CometCard";
import { Flame, Compass, Utensils, Sparkles } from "lucide-react";

interface MenuSectionProps {
  language: "RU" | "EN";
  onBookClick: () => void;
  key?: string;
}

export default function MenuSection({ language, onBookClick }: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<"all" | "catering" | "signature_hot" | "appetizer" | "dessert">("all");

  const filteredItems = activeTab === "all" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeTab);

  const categories = [
    { id: "all", label: language === "RU" ? "Все меню" : "Show All" },
    { id: "catering", label: language === "RU" ? "Фуршетные сеты" : "Catering Plans" },
    { id: "signature_hot", label: language === "RU" ? "Горячее шоу-блюдо" : "Signature Hot" },
    { id: "appetizer", label: language === "RU" ? "Холодные закуски" : "Appetizers" },
    { id: "dessert", label: language === "RU" ? "Десерты" : "Desserts" }
  ];

  const t = {
    title: language === "RU" ? "Гастрономический купол" : "Bespoke Gastronomy Menu",
    desc: language === "RU" 
      ? "Каждое блюдо — это кулинарный спектакль. Мы используем локальные сибирские продукты и премиальные импортные ингредиенты для создания неповторимого вкусового баланса."
      : "Every course is a culinary performance. We blend local Siberian treasures with imported delicacies to compose a flawless flavor symphony.",
    weightLabel: language === "RU" ? "Выход:" : "Weight:",
    bookCta: language === "RU" ? "Обсудить это меню с шефом" : "Compose Your Event Menu"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-10"
    >
      {/* Menu Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="font-serif text-3xl sm:text-4xl text-zinc-100 font-bold tracking-wide">{t.title}</h2>
        <p className="text-sm text-zinc-400 font-sans font-light leading-relaxed">{t.desc}</p>
      </div>

      {/* Menu Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-zinc-900 pb-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id as any)}
            className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
              activeTab === cat.id 
                ? "bg-amber-500/15 border border-amber-500/30 text-amber-400 font-semibold" 
                : "text-zinc-500 hover:text-zinc-300 border border-transparent"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid of Dishes wrapped in CometCards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {/* Wrapping entire card in custom CometCard */}
              <CometCard className="h-full cursor-grab active:cursor-grabbing">
                <div className="flex flex-col justify-between h-full space-y-4">
                  <div className="space-y-4">
                    {/* Render optional generated menu image */}
                    {item.image && (
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-zinc-800/60 bg-zinc-950">
                        <img 
                          src={item.image} 
                          alt={language === "RU" ? item.russianName : item.name}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 right-2 bg-zinc-950/80 border border-zinc-800/80 rounded-full p-2 text-amber-400 flex items-center gap-1 text-[10px] font-mono">
                          <Flame className="w-3.5 h-3.5 text-amber-500" />
                          <span>Show Cook</span>
                        </div>
                      </div>
                    )}

                    {/* Meta Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[9px] font-mono text-zinc-400 uppercase tracking-wider">
                        {item.categoryLabel}
                      </span>
                      {item.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-amber-500/5 text-[9px] font-mono text-amber-400/80 border border-amber-500/10">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg text-zinc-100 font-bold group-hover:text-amber-400 transition-colors">
                        {language === "RU" ? item.russianName : item.name}
                      </h3>
                      <p className="text-xs text-zinc-400 font-sans font-light leading-relaxed">
                        {language === "RU" ? item.russianDescription : item.description}
                      </p>
                    </div>
                  </div>

                  {/* Pricing and Weight Footer */}
                  <div className="pt-4 border-t border-zinc-900 flex justify-between items-end">
                    <div className="text-left">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                        {t.weightLabel}
                      </span>
                      <span className="text-xs font-sans text-zinc-300 font-medium">{item.weight}</span>
                    </div>
                    
                    <div className="text-right">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block">
                        {language === "RU" ? "Цена" : "Price"}
                      </span>
                      <span className="font-serif text-lg text-amber-400 font-bold">
                        {item.price.toLocaleString()} <span className="text-sm font-sans font-normal">₽</span>
                      </span>
                    </div>
                  </div>
                </div>
              </CometCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Booking CTA trigger */}
      <div className="pt-8 flex justify-center">
        <button
          onClick={onBookClick}
          className="px-6 py-3 rounded-xl border border-dashed border-amber-500/30 text-amber-400 hover:text-amber-300 hover:bg-amber-950/10 text-xs font-mono uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-amber-500" />
          {t.bookCta}
        </button>
      </div>
    </motion.div>
  );
}
