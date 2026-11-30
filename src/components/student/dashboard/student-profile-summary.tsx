"use client";

import React, { useState } from "react";
import {
  UserCheck,
  Mail,
  Building,
  GraduationCap,
  ShieldCheck,
  Edit3,
  Calendar,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { DemoUser } from "@/types";
import { MotionButton } from "@/components/ui/button";
import { StudentEditProfileModal } from "./student-edit-profile-modal";

interface StudentProfileSummaryProps {
  currentUser: DemoUser;
  onUpdateUser: (updatedUser: DemoUser) => void;
}

export function StudentProfileSummary({
  currentUser,
  onUpdateUser,
}: StudentProfileSummaryProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#C8A07E]/15 text-[#C8A07E] flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Student Profile Summary
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/30 font-semibold">
              Verified Student Pass
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#B8B3A8]">
            Verified academic identity, institution credentials, and study preferences.
          </p>
        </div>

        <MotionButton
          variant="outline"
          size="sm"
          onClick={() => setIsEditModalOpen(true)}
          className="self-start sm:self-auto rounded-xl text-xs font-semibold px-4 py-2 border-white/10 hover:border-[#C8A07E]/40 text-[#C8A07E] flex items-center gap-1.5 cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Edit Profile</span>
        </MotionButton>
      </div>

      {/* Profile Card */}
      <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden space-y-6">
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute -top-20 -right-20 w-44 h-44 bg-[#C8A07E]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Profile Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-[#C8A07E] shadow-xl"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {currentUser.name}
                </h3>
                <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/30 uppercase">
                  Academic Focus Pass
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#B8B3A8] flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#C8A07E]" />
                <span>{currentUser.email}</span>
              </p>
              <p className="text-xs text-[#746F66]">
                Demo Persona: <strong className="text-white capitalize">{currentUser.role}</strong> • StudySpot Sandbox
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 space-y-1 self-start sm:self-auto">
            <span className="text-[10px] text-[#746F66] uppercase tracking-wider block font-semibold">
              Pass Status
            </span>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#6C8B7F]">
              <ShieldCheck className="w-4 h-4" />
              <span>Active & Verified</span>
            </div>
            <span className="text-[10px] text-[#B8B3A8] block">ID: ST-ACAD-2026</span>
          </div>
        </div>

        {/* Details Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-[10px] text-[#746F66] uppercase block flex items-center gap-1">
              <Building className="w-3 h-3 text-[#C8A07E]" /> Academic Institution
            </span>
            <strong className="text-white block text-sm">
              {currentUser.institutionOrCompany || "IIIT Hyderabad"}
            </strong>
            <span className="text-[11px] text-[#B8B3A8] block">Department of Computer Science</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-[10px] text-[#746F66] uppercase block flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-[#6C8B7F]" /> Study Preference
            </span>
            <strong className="text-white block text-sm">Silent Reading & Fiber Wi-Fi</strong>
            <span className="text-[11px] text-[#B8B3A8] block">Prefers &lt;35 dB Whisper Discipline</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
            <span className="text-[10px] text-[#746F66] uppercase block flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#C8A07E]" /> Student Member Since
            </span>
            <strong className="text-white block text-sm">September 2025</strong>
            <span className="text-[11px] text-[#B8B3A8] block">Verified Student Account</span>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <StudentEditProfileModal
        currentUser={currentUser}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={onUpdateUser}
      />
    </div>
  );
}
