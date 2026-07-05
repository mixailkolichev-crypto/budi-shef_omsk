/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { FEATURES } from "../data";
import { CometCard } from "./CometCard";
import { Users, Flame, ShieldAlert, Sliders, CheckSquare, Sparkles } from "lucide-react";

interface FeaturesSectionProps {
  language: "RU" | "EN";
  onBookClick: () => void;
  key?: string;
}

export default function FeaturesSection({ language, onBookClick }: FeaturesSectionProps) {
  
  // High reliability icon resolver to avoid dynamic compilation issues
  const renderIcon = (name: string) => {
    switch (name) {
      case "Users":
        return <Users className="w-6 h-6 text-amber-400" />;
      case "Flame":
        return <Flame className="w-6 h-6 text-amber-400" />;
      case "ShieldAlert":
        return <ShieldAlert className="w-6 h-6 text-amber-400" />;
      case "Sliders":
        return <Sliders className="w-6 h-6 text-amber-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-amber-400" />;
    }
  };

  const t = {
    title: language === "RU" ? "Высшие Стандарты Сервиса" : "Elite Service Standard",
    desc: language === "RU" 
      ? "В Омске больше нет аналогов нашей концепции. Мы отказались от привычного потока гостей, чтобы подарить вам идеальный закрытый вечер без компромиссов."
      : "Our format is completely unprecedented in Omsk. We rejected high-volume traffic to grant you a flawless private evening of absolute culinary luxury.",
    exclusiveCTA: language === "RU" ? "Спланировать индивидуальный вечер" : "Configure Your Exclusive Evening",
    includedTitle: language === "RU" ? "Каждое закрытое событие по умолчанию включает:" : "Every reservation automatically includes:"
  };

  const guarantees = language === "RU" ? [
    "Персональная сервировка посудой из сланца и хрусталя",
    "Синхронная подача блюд «в обнос» или индивидуально",
    "Профессиональное звуковое и мультимедийное сопровождение залов",
    "Отсутствие посторонних гостей на всей территории комплекса"
  ] : [
    "Personalized crystal and authentic black slate dining sets",
    "Bespoke synchronized table service by elite staff",
    "High-fidelity acoustics and multi-room sound engineering",
    "Total absence of outsiders across the entire complex premises"
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-12 sm:space-y-16"
    >
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="font-serif text-3xl sm:text-4xl text-zinc-100 font-bold tracking-wide">{t.title}</h2>
        <p className="text-sm text-zinc-400 font-sans font-light leading-relaxed">{t.desc}</p>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FEATURES.map((feature, idx) => (
          <CometCard key={feature.id} className="cursor-help">
            <div className="space-y-4 flex flex-col justify-between h-full">
              <div className="space-y-3">
                {/* Icon & Badge Header */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-xl">
                    {renderIcon(feature.iconName)}
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[9px] font-mono font-semibold tracking-widest text-amber-400 uppercase">
                    {feature.badge}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-serif text-xl text-zinc-100 font-bold pt-2">
                  {language === "RU" ? feature.russianTitle : feature.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-zinc-400 font-sans font-light leading-relaxed">
                  {language === "RU" ? feature.russianDescription : feature.description}
                </p>
              </div>

              {/* Aesthetic indicator index */}
              <div className="pt-4 border-t border-zinc-900/60 flex justify-between items-center text-[10px] font-mono text-zinc-600">
                <span>BADI-CHEF CONCEPT</span>
                <span>0{idx + 1} / 04</span>
              </div>
            </div>
          </CometCard>
        ))}
      </div>

      {/* Automatically Included Checklist */}
      <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-900 rounded-2xl p-6 sm:p-8 space-y-6">
        <h3 className="font-serif text-lg sm:text-xl text-zinc-200 font-semibold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-500" />
          {t.includedTitle}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {guarantees.map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-400">
              <div className="mt-0.5 p-1 bg-amber-500/10 border border-amber-500/20 rounded text-amber-400 flex-shrink-0">
                <CheckSquare className="w-3.5 h-3.5" />
              </div>
              <span className="leading-relaxed font-sans">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Block */}
      <div className="flex justify-center">
        <button
          onClick={onBookClick}
          className="bg-amber-500 text-zinc-950 px-8 py-4 rounded-sm font-bold tracking-tighter hover:bg-amber-400 hover:scale-[1.02] transition-all uppercase text-xs cursor-pointer shadow-lg shadow-amber-950/20"
        >
          {t.exclusiveCTA}
        </button>
      </div>
    </motion.div>
  );
}
