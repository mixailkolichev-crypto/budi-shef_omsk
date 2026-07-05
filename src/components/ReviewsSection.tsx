/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { REVIEWS } from "../data";
import { CometCard } from "./CometCard";
import { Star, MessageSquareCode, Plus, CheckCircle2, User, Sparkles } from "lucide-react";
import { Review } from "../types";

interface ReviewsSectionProps {
  language: "RU" | "EN";
  key?: string;
}

export default function ReviewsSection({ language }: ReviewsSectionProps) {
  const [localReviews, setLocalReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [tags, setTags] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Load reviews on mount
  useEffect(() => {
    const stored = localStorage.getItem("badi_chef_reviews");
    if (stored) {
      const parsed = JSON.parse(stored);
      setLocalReviews([...parsed, ...REVIEWS]);
    } else {
      setLocalReviews(REVIEWS);
    }
  }, []);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;

    const parsedTags = tags
      ? tags.split(",").map(t => t.trim()).filter(Boolean)
      : [language === "RU" ? "Реальный гость" : "Verified Guest"];

    const newReview: Review = {
      id: "REV-" + Math.floor(1000 + Math.random() * 9000),
      author: author.trim(),
      rating,
      role: role.trim() || (language === "RU" ? "Гость Бади-шеф" : "Badi-chef Guest"),
      text: text.trim(),
      date: new Date().toLocaleDateString(language === "RU" ? "ru-RU" : "en-US", { month: "long", year: "numeric" }),
      tags: parsedTags
    };

    const updated = [newReview, ...localReviews.filter(r => !REVIEWS.some(init => init.id === r.id))];
    localStorage.setItem("badi_chef_reviews", JSON.stringify(updated));
    setLocalReviews([newReview, ...localReviews]);
    
    // Reset form & show success
    setAuthor("");
    setRole("");
    setRating(5);
    setText("");
    setTags("");
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowForm(false);
    }, 2500);
  };

  const t = {
    title: language === "RU" ? "Отзывы наших гостей" : "Elite Testimonials",
    desc: language === "RU" 
      ? "Честная обратная связь от тех, кто уже разделил с нами свой вечер. Средний рейтинг заведения — 4.3 в Омске."
      : "Authentic feedback from those who have spent their valuable evenings inside our private culinary sanctuary.",
    addReviewBtn: language === "RU" ? "Оставить свой отзыв" : "Write a Review",
    nameLabel: language === "RU" ? "Ваше Имя" : "Your Name",
    roleLabel: language === "RU" ? "Ваша роль или статус события" : "Your Role or Event Type",
    rolePlaceholder: language === "RU" ? "например: Юбиляр, Свадебный организатор" : "e.g., Anniversary Celebrant, Corporate Guest",
    ratingLabel: language === "RU" ? "Оценка" : "Rating",
    textLabel: language === "RU" ? "Ваше впечатление" : "Your Experience",
    tagsLabel: language === "RU" ? "Теги через запятую (например: Обслуживание, Подача)" : "Tags separated by commas (e.g. Service, Plating)",
    submitBtn: language === "RU" ? "Опубликовать отзыв" : "Publish Review",
    successMsg: language === "RU" ? "Спасибо! Отзыв успешно опубликован." : "Thank you! Your feedback is successfully live.",
    verifiedGuest: language === "RU" ? "Проверенный визит" : "Verified Guest"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="space-y-12"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-4 border-b border-zinc-900 pb-6">
        <div className="text-center sm:text-left space-y-1">
          <h2 className="font-serif text-3xl sm:text-4xl text-zinc-100 font-bold tracking-wide">{t.title}</h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans font-light">{t.desc}</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-zinc-900 text-amber-400 border border-zinc-800 hover:bg-zinc-850 px-6 py-2.5 rounded-sm font-bold tracking-tighter hover:scale-[1.02] transition-all uppercase text-xs cursor-pointer flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4 text-amber-500" />
          {t.addReviewBtn}
        </button>
      </div>

      {/* Review Submission Form Modal / Drawer */}
      <AnimatePresence>
        {showForm && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-zinc-950/80 border border-zinc-900 rounded-2xl p-6 space-y-6"
          >
            {submitSuccess ? (
              <div className="py-8 text-center space-y-3 font-sans">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-zinc-200">{t.successMsg}</h3>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4 text-xs sm:text-sm font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-amber-500" />
                      {t.nameLabel}*
                    </label>
                    <input 
                      type="text" 
                      required 
                      value={author} 
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-zinc-400 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      {t.roleLabel}
                    </label>
                    <input 
                      type="text" 
                      placeholder={t.rolePlaceholder} 
                      value={role} 
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Star selection */}
                <div className="space-y-1.5">
                  <label className="text-zinc-400 block">{t.ratingLabel}</label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        className="p-1 text-zinc-600 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        <Star className={`w-6 h-6 ${star <= rating ? "fill-current text-amber-400" : "text-zinc-700"}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text Description */}
                <div className="space-y-1.5">
                  <label className="text-zinc-400 flex items-center gap-1">
                    <MessageSquareCode className="w-3.5 h-3.5 text-amber-500" />
                    {t.textLabel}*
                  </label>
                  <textarea 
                    rows={4} 
                    required 
                    value={text} 
                    onChange={(e) => setText(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                {/* Custom tags input */}
                <div className="space-y-1.5">
                  <label className="text-zinc-400 block">{t.tagsLabel}</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Праздник, Фламбе, Шеф Сергей" 
                    value={tags} 
                    onChange={(e) => setTags(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="bg-amber-500 text-zinc-950 px-6 py-2.5 rounded-sm font-bold tracking-tighter hover:bg-amber-400 hover:scale-[1.02] transition-all uppercase text-xs cursor-pointer shadow-lg shadow-amber-950/20"
                  >
                    {t.submitBtn}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reviews List Stack in a luxurious column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {localReviews.map((review) => (
          <CometCard key={review.id} className="h-full">
            <div className="flex flex-col justify-between h-full space-y-5">
              <div className="space-y-3">
                {/* Review Header with Stars */}
                <div className="flex justify-between items-center">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-current" : "text-zinc-800"}`} />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">
                    {review.date}
                  </span>
                </div>

                {/* Core Review Text */}
                <p className="text-xs sm:text-sm text-zinc-300 font-sans font-light italic leading-relaxed">
                  « {review.text} »
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-zinc-900/60 flex justify-between items-center">
                <div>
                  <h4 className="font-serif text-sm font-bold text-zinc-100 tracking-wide">
                    {review.author}
                  </h4>
                  <span className="text-[10px] text-zinc-500 block mt-0.5">
                    {review.role}
                  </span>
                </div>

                {/* Badges/Tags for the review */}
                <div className="flex flex-wrap gap-1 max-w-[160px] justify-end">
                  {review.tags.slice(0, 2).map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-850 text-[9px] font-mono text-zinc-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CometCard>
        ))}
      </div>
    </motion.div>
  );
}
