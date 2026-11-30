"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldAlert, Building2, UserCheck, ArrowRight, Compass, Sparkles } from "lucide-react";
import { MotionButton } from "@/components/ui/button";
import { DEMO_USERS } from "@/lib/sample-data";
import { useApp } from "@/context/app-context";

interface HostAccessGuardProps {
  onUnlock?: () => void;
  title?: string;
  subtitle?: string;
}

export function HostAccessGuard({ onUnlock, title, subtitle }: HostAccessGuardProps) {
  const { currentUser, login, setAuthModalOpen } = useApp();

  const hostUser = DEMO_USERS.find((u) => u.role === "host") || DEMO_USERS[1];

  const handleSwitchToHost = () => {
    if (hostUser) {
      login(hostUser);
      if (onUnlock) onUnlock();
    }
  };

  const isStudent = currentUser?.role === "student";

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
          <Building2 className="w-8 h-8" />
        </div>

        {/* Titles */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Host Portal Access Control</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {title || "Space Host Listing Wizard"}
          </h1>
          <p className="text-sm text-[#B8B3A8] max-w-md mx-auto leading-relaxed">
            {subtitle ? (
              subtitle
            ) : isStudent ? (
              <>
                You are currently signed in as <strong className="text-white">{currentUser.name}</strong> (Student Persona).
                Listing study venues is reserved for registered Space Host partners.
              </>
            ) : (
              <>
                To list a study venue, library, or café on StudySpot, you must be signed in with a Space Host partner account.
              </>
            )}
          </p>
        </div>

        {/* Space Host Demo Persona Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-left max-w-md mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={hostUser.avatar}
              alt={hostUser.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-[#C8A07E]"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm">{hostUser.name}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/30 font-semibold uppercase">
                  Space Host Demo
                </span>
              </div>
              <span className="text-xs text-[#B8B3A8] block mt-0.5">
                {hostUser.institutionOrCompany}
              </span>
              <span className="text-[11px] text-[#746F66]">{hostUser.email}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <MotionButton
            variant="bronze"
            size="default"
            onClick={handleSwitchToHost}
            className="w-full sm:w-auto rounded-xl text-xs font-semibold shadow-xl px-6 py-3 cursor-pointer"
          >
            <UserCheck className="w-4 h-4 mr-2" />
            Switch to Space Host ({hostUser.name.split(" ")[0]})
          </MotionButton>

          <Link
            href="/spaces"
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-[#B8B3A8] hover:text-white transition-colors inline-flex items-center justify-center gap-1.5"
          >
            <Compass className="w-3.5 h-3.5" />
            Return to Explore Spaces
          </Link>
        </div>

        <div className="pt-2 text-[11px] text-[#746F66]">
          Simulated Demonstration Mode • Instant Persona Switch
        </div>
      </motion.div>
    </div>
  );
}
