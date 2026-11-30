"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, GraduationCap, Building2, UserCheck, ShieldCheck, Sparkles, ArrowRight, User } from "lucide-react";
import { useApp } from "@/context/app-context";
import { DEMO_USERS } from "@/lib/sample-data";
import { MotionButton } from "@/components/ui/button";

export function AuthModal() {
  const { isAuthModalOpen, setAuthModalOpen, login, currentUser } = useApp();
  const [customName, setCustomName] = useState("");
  const [customEmail, setCustomEmail] = useState("");
  const [isGuestMode, setIsGuestMode] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isAuthModalOpen) {
        setAuthModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAuthModalOpen, setAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleCustomGuestLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    login({
      id: `user-guest-${Date.now()}`,
      name: customName.trim(),
      email: customEmail.trim() || `${customName.toLowerCase().replace(/\s+/g, "")}@demo.local`,
      role: "student",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      institutionOrCompany: "Guest Explorer",
    });
  };

  return (
    <AnimatePresence>
      <div
        onClick={() => setAuthModalOpen(false)}
        className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          className="bg-[#111614] rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 border border-white/20 relative shadow-[0_25px_50px_-12px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#C8A07E]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-[#6C8B7F]/20 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="flex items-start justify-between relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C8A07E]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Demo Authentication</span>
              </div>
              <h2 id="auth-modal-title" className="text-2xl font-bold tracking-tight text-white mt-1">
                Choose a Demo Persona
              </h2>
              <p className="text-xs sm:text-sm text-[#B8B3A8] mt-1">
                Select a simulated profile to experience personalized space booking, favorites, and desk passes.
              </p>
            </div>
            <button
              onClick={() => setAuthModalOpen(false)}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Demonstration Notice */}
          <div className="p-3.5 rounded-2xl bg-[#C8A07E]/10 border border-[#C8A07E]/25 text-xs text-[#EFECE6] flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#C8A07E] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[#C8A07E]">Simulated Environment:</span> No real accounts, passwords, or cloud databases are touched. One-click session tokens are stored in your local browser sandbox.
            </div>
          </div>

          {!isGuestMode ? (
            /* Personas Selection Cards */
            <div className="space-y-3 relative z-10">
              {DEMO_USERS.map((user) => {
                const isStudent = user.role === "student";
                const isCurrentlyActive = currentUser?.id === user.id;

                return (
                  <motion.div
                    key={user.id}
                    whileHover={{ scale: 1.015, y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => login(user)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                      isCurrentlyActive
                        ? "bg-[#C8A07E]/15 border-[#C8A07E] shadow-[0_0_20px_rgba(200,160,126,0.25)]"
                        : "bg-white/[0.04] border-white/10 hover:border-[#C8A07E]/50 hover:bg-white/[0.08]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[#C8A07E]/40"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-semibold text-white group-hover:text-[#C8A07E] transition-colors">
                            {user.name}
                          </h4>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold ${
                              isStudent
                                ? "bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/40"
                                : "bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/40"
                            }`}
                          >
                            {isStudent ? "Student Demo" : "Space Host Demo"}
                          </span>
                        </div>
                        <p className="text-xs text-[#B8B3A8] mt-0.5">
                          {user.institutionOrCompany}
                        </p>
                        <p className="text-[11px] text-[#746F66]">{user.email}</p>
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#C8A07E] group-hover:text-[#0B0F0E] transition-all">
                      {isCurrentlyActive ? <UserCheck className="w-4 h-4 text-[#C8A07E]" /> : <ArrowRight className="w-4 h-4" />}
                    </div>
                  </motion.div>
                );
              })}

              {/* Guest Login Option */}
              <button
                type="button"
                onClick={() => setIsGuestMode(true)}
                className="w-full py-3 px-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.05] text-xs text-[#B8B3A8] hover:text-white flex items-center justify-center gap-2 transition-colors cursor-pointer mt-2"
              >
                <User className="w-4 h-4 text-[#C8A07E]" />
                <span>Or create a custom guest explorer name</span>
              </button>
            </div>
          ) : (
            /* Custom Guest Form */
            <form onSubmit={handleCustomGuestLogin} className="space-y-4 relative z-10">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#B8B3A8]">Your Display Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jordan Lee"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-[#746F66] text-sm focus:outline-none focus:border-[#C8A07E] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#B8B3A8]">Demo Email (Optional)</label>
                <input
                  type="email"
                  placeholder="jordan@study.edu"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-[#746F66] text-sm focus:outline-none focus:border-[#C8A07E] transition-colors"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsGuestMode(false)}
                  className="px-4 py-2 rounded-xl text-xs text-[#B8B3A8] hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Back to Personas
                </button>
                <MotionButton
                  type="submit"
                  variant="bronze"
                  size="default"
                  className="flex-1 justify-center rounded-xl text-xs font-semibold"
                >
                  Continue as Guest Explorer
                </MotionButton>
              </div>
            </form>
          )}

          {/* Footer note */}
          <div className="text-center pt-2 border-t border-white/10">
            <span className="text-[11px] text-[#746F66]">
              StudySpot v7.6 Prototype • Dark Charcoal & Champagne Bronze Theme
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
