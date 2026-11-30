"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Headphones, Sparkles, Users, Coffee, Terminal, CheckCircle2 } from "lucide-react";
import { STUDY_MOODS } from "@/lib/sample-data";
import { springResponsive } from "@/lib/animations";

const iconMap = {
  Headphones,
  Sparkles,
  Users,
  Coffee,
  Terminal,
};

interface MoodSelectorProps {
  onSelectMood?: (moodId: string) => void;
}

export function MoodSelector({ onSelectMood }: MoodSelectorProps) {
  const [selectedMoodId, setSelectedMoodId] = useState<string>("deep-focus");
  const shouldReduceMotion = useReducedMotion();

  const handleSelect = (id: string) => {
    setSelectedMoodId(id);
    if (onSelectMood) {
      onSelectMood(id);
    }
  };

  return (
    <section className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
          <span>Study Mode & Atmosphere</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
          Choose Your Study Mood
        </h2>
        <p className="text-sm sm:text-base text-[#B8B3A8] max-w-xl mx-auto">
          Every session requires a different environment. Select the energy level that matches your goal.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {STUDY_MOODS.map((mood) => {
          const IconComponent = iconMap[mood.iconName as keyof typeof iconMap] || Sparkles;
          const isSelected = selectedMoodId === mood.id;

          return (
            <motion.div
              key={mood.id}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -4, scale: 1.015, transition: springResponsive }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              onClick={() => handleSelect(mood.id)}
              className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? "glass-strong border-[#C8A07E] shadow-[0_8px_32px_-4px_rgba(200,160,126,0.3)] ring-1 ring-[#C8A07E]/50 bg-[rgba(30,39,34,0.85)]"
                  : "glass-card border-white/10 hover:border-white/20"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#C8A07E] text-[#0B0F0E] shadow-md"
                        : "bg-white/5 border border-white/10 text-[#C8A07E]"
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  {isSelected && (
                    <span className="text-[#C8A07E] flex items-center text-xs font-semibold gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Active
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-base text-white mb-1.5">{mood.label}</h3>
                <p className="text-xs text-[#B8B3A8] leading-relaxed">{mood.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-medium text-[#6C8B7F]">
                Matches: {mood.recommendedCategory}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
