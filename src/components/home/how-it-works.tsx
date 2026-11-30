"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Sliders, CheckCircle, HelpCircle } from "lucide-react";
import { springResponsive } from "@/lib/animations";

export function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  const steps = [
    {
      number: "01",
      title: "Search for a place",
      description: "Enter your neighborhood, select your study mood, or search by specific amenity like high-speed fiber or silent booths.",
      icon: Search,
      highlight: "Location & Mood Filter",
    },
    {
      number: "02",
      title: "Compare study spaces",
      description: "Review acoustic notes, estimated Wi-Fi benchmarks, seat capacities, and socket access before making the trip.",
      icon: Sliders,
      highlight: "Acoustic & Tech Metrics",
    },
    {
      number: "03",
      title: "Find your perfect spot",
      description: "Pick your table with confidence. No surprises, no crowded hunt, and no unreliable internet connections.",
      icon: CheckCircle,
      highlight: "Seamless Productivity",
    },
  ];

  return (
    <section id="how-it-works" className="py-12 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 scroll-mt-28">
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Simple 3-Step Process</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
          How StudySpot Works
        </h2>
        <p className="text-sm sm:text-base text-[#B8B3A8] max-w-xl mx-auto">
          We take the friction out of finding a place to get real work done.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.number}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -4, scale: 1.015, transition: springResponsive }
              }
              className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center font-bold text-lg shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-3xl font-bold text-white/10">
                    {step.number}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6C8B7F]">
                    {step.highlight}
                  </span>
                  <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#B8B3A8] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-[#746F66]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C8A07E]" />
                <span>Step {idx + 1} of 3</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
