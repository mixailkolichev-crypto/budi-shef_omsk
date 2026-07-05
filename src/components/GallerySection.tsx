/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GALLERY_ITEMS } from "../data";
import { CometCard } from "./CometCard";
import { Maximize2, Compass, X, MapPin } from "lucide-react";

interface GallerySectionProps {
  language: "RU" | "EN";
  key?: string;
}

export default function GallerySection({ language }: GallerySectionProps) {
  const [filter, setFilter] = useState<"all" | "hall" | "food" | "show">("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = filter === "all" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  const tabs = [
    { id: "all", label: language === "RU" ? "Все фото" : "Show All" },
    { id: "hall", label: language === "RU" ? "Интерьер VIP-залов" : "VIP Hall" },
    { id: "food", label: language === "RU" ? "Плейтинг и Блюда" : "Exquisite Plating" },
    { id: "show", label: language === "RU" ? "Кулинарные Шоу" : "Chef Live Shows" }
  ];

  const t = {
    title: language === "RU" ? "Атмосфера Бади-шеф" : "The Visual Identity",
    desc: language === "RU" 
      ? "Взгляните на наше пространство: благородные темные тона, профессиональное освещение и кулинарная лаборатория, готовая открыться только для вас."
      : "Step into our dark luxury world: pristine ambient lighting, professional kitchen lines, and intimate seating configurations crafted exclusively for your party.",
    closeBtn: language === "RU" ? "Закрыть" : "Close Overlay"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-10"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="font-serif text-3xl sm:text-4xl text-zinc-100 font-bold tracking-wide">{t.title}</h2>
        <p className="text-sm text-zinc-400 font-sans font-light leading-relaxed">{t.desc}</p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-zinc-900 pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
              filter === tab.id 
                ? "bg-amber-500/15 border border-amber-500/30 text-amber-400 font-semibold" 
                : "text-zinc-500 hover:text-zinc-300 border border-transparent"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid wrapped in CometCard */}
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
              onClick={() => setSelectedImage(item.url)}
              className="group cursor-pointer"
            >
              <CometCard className="p-4 bg-zinc-950/40 hover:border-zinc-700/80 transition-colors">
                <div className="space-y-3">
                  {/* Photo container */}
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-zinc-900 border border-zinc-900">
                    <img 
                      src={item.url} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark sleek gradient hover trigger */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    
                    {/* Zoom icon floating */}
                    <div className="absolute top-2 right-2 p-2 rounded-full bg-zinc-950/80 border border-zinc-800 text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>

                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[10px] font-mono text-amber-400 bg-zinc-950/80 border border-zinc-850 px-2 py-0.5 rounded">
                      <Compass className="w-3 h-3" />
                      <span>{item.categoryLabel}</span>
                    </div>
                  </div>

                  {/* Descriptive text */}
                  <div>
                    <h3 className="font-serif text-sm font-semibold text-zinc-100 tracking-wide group-hover:text-amber-400 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed font-sans font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CometCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Lightbox Modal Overlay for zoomed view */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-100 bg-zinc-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 bg-zinc-900 border border-zinc-800 rounded-full text-zinc-400 hover:text-zinc-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-5xl max-h-[85vh] overflow-hidden rounded-2xl border border-zinc-800 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                alt="Selected preview" 
                className="w-full h-auto max-h-[80vh] object-contain"
                referrerPolicy="no-referrer"
              />
              {/* Info ribbon in lightbox */}
              <div className="absolute bottom-0 inset-x-0 bg-zinc-950/90 border-t border-zinc-800 p-4 flex justify-between items-center text-xs font-sans text-zinc-400">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" />
                  <span>Бади-шеф Омск (Badi-chef Omsk)</span>
                </div>
                <span>{language === "RU" ? "Приватный VIP формат" : "Exclusive Private Format"}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
