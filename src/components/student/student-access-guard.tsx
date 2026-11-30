"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap, UserCheck, ArrowRight, Compass, Sparkles } from "lucide-react";
import { MotionButton } from "@/components/ui/button";
import { DEMO_USERS } from "@/lib/sample-data";
import { useApp } from "@/context/app-context";

interface StudentAccessGuardProps {
  onUnlock?: () => void;
  title?: string;
  subtitle?: string;
}

export function StudentAccessGuard({ onUnlock, title, subtitle }: StudentAccessGuardProps) {
  const { currentUser, login, setAuthModalOpen } = useApp();

  const studentUser = DEMO_USERS.find((u) => u.role === "student") || DEMO_USERS[0];

  const handleSwitchToStudent = () => {
    if (studentUser) {
      login(studentUser);
      if (onUnlock) onUnlock();
    }
  };

  const isHost = currentUser?.role === "host";

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-20 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card p-8 sm:p-12 rounded-3xl border border-[#C8A07E]/30 shadow-2xl relative overflow-hidden space-y-6"
      >
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#C8A07E]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#6C8B7F]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Icon Badge */}
        <div className="w-16 h-16 rounded-2xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center mx-auto shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
          <GraduationCap className="w-8 h-8" />
        </div>

        {/* Titles */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Student Dashboard Access Guard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {title || "Student & Researcher Dashboard"}
          </h1>
          <p className="text-sm text-[#B8B3A8] max-w-md mx-auto leading-relaxed">
            {subtitle ? (
              subtitle
            ) : isHost ? (
              <>
                You are currently signed in as <strong className="text-white">{currentUser.name}</strong> (Space Host Persona).
                The Student Dashboard is reserved for students and academic researchers to manage desk passes and study hours.
              </>
            ) : (
              <>
                To view upcoming reservations, track focus hours, and manage study passes, sign in with the student demo persona.
              </>
            )}
          </p>
        </div>

        {/* Student Demo Persona Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-left max-w-md mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={studentUser.avatar}
              alt={studentUser.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-[#C8A07E]"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm">{studentUser.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/30 font-semibold uppercase">
                  Student Demo
                </span>
              </div>
              <span className="text-xs text-[#B8B3A8] block mt-0.5">
                {studentUser.institutionOrCompany}
              </span>
              <span className="text-[11px] text-[#746F66]">{studentUser.email}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <MotionButton
            variant="bronze"
            size="default"
            onClick={handleSwitchToStudent}
            className="w-full sm:w-auto rounded-xl text-xs font-semibold px-6 py-3 cursor-pointer shadow-lg"
          >
            <UserCheck className="w-4 h-4 mr-2" />
            <span>Switch to Alex Rivera (Student)</span>
          </MotionButton>

          <Link
            href="/spaces"
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-[#B8B3A8] hover:text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#C8A07E]" />
            <span>Explore Spaces</span>
          </Link>
        </div>

        {/* Footer Hint */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="text-xs text-[#746F66] hover:text-[#C8A07E] transition-colors underline cursor-pointer"
          >
            Looking for another persona? Switch accounts here
          </button>
        </div>
      </motion.div>
    </div>
  );
}
