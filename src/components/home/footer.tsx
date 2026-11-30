"use client";

import React from "react";
import { BookOpen, MapPin, Mail, Sparkles, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer id="about" className="border-t border-white/10 bg-[#070A09] pt-16 pb-12 text-[#B8B3A8] scroll-mt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">StudySpot</span>
            </div>

            <p className="text-sm text-[#B8B3A8] leading-relaxed max-w-sm">
              Smart Study Space Finder. Discover inspiring cafés, peaceful libraries, and productive workspaces designed for deep focus.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#746F66]">
              <MapPin className="w-3.5 h-3.5 text-[#6C8B7F]" />
              <span>Built for students, developers & remote workers</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Explore Spaces</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#featured" className="hover:text-[#C8A07E] transition-colors">
                  Heritage Libraries
                </a>
              </li>
              <li>
                <a href="#featured" className="hover:text-[#C8A07E] transition-colors">
                  Biophilic Work Lounges
                </a>
              </li>
              <li>
                <a href="#featured" className="hover:text-[#C8A07E] transition-colors">
                  Specialty Coffee Bars
                </a>
              </li>
              <li>
                <a href="#featured" className="hover:text-[#C8A07E] transition-colors">
                  Silent Coworking Pods
                </a>
              </li>
              <li className="pt-1">
                <a href="/list-space" className="text-[#C8A07E] font-medium hover:underline inline-flex items-center gap-1">
                  <span>List Your Space</span>
                </a>
              </li>
              <li>
                <a href="/host/dashboard" className="text-[#C8A07E] font-medium hover:underline inline-flex items-center gap-1">
                  <span>Host Partner Dashboard</span> →
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">About & Contact</h4>
            <p className="text-xs text-[#B8B3A8] leading-relaxed">
              Have a study space to suggest or feedback to share? Reach our editorial curation team.
            </p>
            <div className="pt-1">
              <a
                href="mailto:curators@studyspot.app"
                className="inline-flex items-center gap-2 text-xs text-[#C8A07E] hover:underline font-medium"
              >
                <Mail className="w-3.5 h-3.5" /> curators@studyspot.app
              </a>
            </div>

            <div className="flex flex-wrap gap-4 pt-3 text-xs text-[#746F66]">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">
                Community Guidelines
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#746F66]">
          <p>© 2026 StudySpot. All rights reserved. Demonstration product prototype.</p>
          <div className="flex items-center gap-2">
            <span>Crafted with precision & focus</span>
            <Sparkles className="w-3.5 h-3.5 text-[#C8A07E]" />
          </div>
        </div>
      </div>
    </footer>
  );
}
