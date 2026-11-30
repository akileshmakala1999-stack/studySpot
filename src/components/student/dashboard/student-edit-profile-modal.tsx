"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, User, Building, BookOpen, Check, Sparkles } from "lucide-react";
import { DemoUser } from "@/types";
import { MotionButton } from "@/components/ui/button";

interface StudentEditProfileModalProps {
  currentUser: DemoUser;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedUser: DemoUser) => void;
}

export function StudentEditProfileModal({
  currentUser,
  isOpen,
  onClose,
  onSave,
}: StudentEditProfileModalProps) {
  const [name, setName] = useState(currentUser.name);
  const [institution, setInstitution] = useState(currentUser.institutionOrCompany || "");
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    setName(currentUser.name);
    setInstitution(currentUser.institutionOrCompany || "");
  }, [currentUser]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const updatedUser: DemoUser = {
      ...currentUser,
      name: name.trim(),
      institutionOrCompany: institution.trim(),
    };

    onSave(updatedUser);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-modal-title"
          className="relative w-full max-w-md bg-[#0E1312] border border-[#C8A07E]/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/30 text-[10px] font-semibold uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>Demo Student Profile</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Edit Profile Details
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#B8B3A8] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#B8B3A8] flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#C8A07E]" /> Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="glass-input w-full h-11 rounded-xl px-3.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C8A07E]"
                placeholder="e.g. Alex Rivera"
              />
            </div>

            {/* Institution / Affiliation */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#B8B3A8] flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-[#6C8B7F]" /> Academic Institution
              </label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="glass-input w-full h-11 rounded-xl px-3.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#C8A07E]"
                placeholder="e.g. IIIT Hyderabad • Computer Science"
              />
            </div>

            {/* Email (Readonly demo) */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#746F66]">
                Academic Email (Read-Only Demo)
              </label>
              <input
                type="email"
                value={currentUser.email}
                disabled
                className="w-full h-11 rounded-xl px-3.5 text-xs text-[#746F66] bg-white/[0.02] border border-white/5 cursor-not-allowed select-none"
              />
            </div>

            {savedSuccess && (
              <div className="p-3 rounded-xl bg-[#6C8B7F]/20 border border-[#6C8B7F]/40 text-[#82A195] text-xs flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>Profile preferences updated successfully!</span>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs text-[#B8B3A8] hover:text-white hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <MotionButton
                variant="bronze"
                size="default"
                type="submit"
                className="rounded-xl text-xs font-semibold px-5 py-2.5 cursor-pointer shadow-lg"
              >
                Save Preferences
              </MotionButton>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
