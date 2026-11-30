"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Wifi,
  Users,
  Zap,
  Star,
  Heart,
  Volume2,
  CalendarCheck,
  Clock,
  ShieldCheck,
  Check,
  Compass,
  Sparkles,
  Share2,
  Coffee,
  Car,
  Lock,
  Wind,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Maximize2,
  X
} from "lucide-react";
import { Navbar } from "@/components/home/navbar";
import { Footer } from "@/components/home/footer";
import { SAMPLE_STUDY_SPACES } from "@/lib/sample-data";
import { Badge } from "@/components/ui/badge";
import { MotionButton } from "@/components/ui/button";
import { useApp } from "@/context/app-context";

// Sample gallery photos for spaces
const GALLERY_EXTRAS = [
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
];

// Sample verified customer reviews
const SAMPLE_REVIEWS = [
  {
    id: "rev-1",
    author: "Alex Rivera",
    role: "Computer Science Researcher",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "3 days ago",
    content: "Outstanding acoustic discipline. I finished writing my entire research paper draft here without a single distraction. The quiet focus atmosphere and stable connectivity were exceptional.",
  },
  {
    id: "rev-2",
    author: "Rohan Mehta",
    role: "Full-Stack Developer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    date: "1 week ago",
    content: "Power sockets at every single seat and ergonomic chairs that make 6-hour coding sessions effortless. Easily the best focus spot in this area.",
  },
  {
    id: "rev-3",
    author: "Priya Sharma",
    role: "Civil Services Aspirant",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    rating: 4.8,
    date: "2 weeks ago",
    content: "The natural biophilic daylight and peaceful study areas create such a calming mindset. Desk passes are smooth and reception staff respect the quiet policy.",
  },
];

function SpaceDetailContent() {
  const params = useParams();
  const { isFavorite, toggleFavorite, setBookingSpace } = useApp();

  const spaceId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const space = SAMPLE_STUDY_SPACES.find((s) => s.id === spaceId);

  const [activeImage, setActiveImage] = useState<string>(space?.imageUrl || "");
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isLightboxOpen) {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen]);

  // Track recently viewed space in localStorage
  useEffect(() => {
    if (space?.id) {
      try {
        const stored = JSON.parse(localStorage.getItem("studyspot_recently_viewed") || "[]");
        const list = Array.isArray(stored) ? stored.filter((id: string) => id !== space.id) : [];
        const updated = [space.id, ...list].slice(0, 10);
        localStorage.setItem("studyspot_recently_viewed", JSON.stringify(updated));
      } catch {
        // ignore
      }
    }
  }, [space?.id]);

  if (!space) {
    return (
      <div className="min-h-screen bg-[#0B0F0E] text-[#EFECE6] flex flex-col justify-between">
        <Navbar />
        <main className="pt-32 pb-20 max-w-xl mx-auto px-4 text-center space-y-5 my-auto">
          <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-[#C8A07E] flex items-center justify-center mx-auto">
            <Compass className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-white">Space Not Found</h1>
          <p className="text-sm text-[#B8B3A8]">
            The study space profile you requested does not exist or has been archived.
          </p>
          <div>
            <Link
              href="/spaces"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C8A07E] text-[#0B0F0E] font-semibold text-xs hover:bg-[#d8b08e] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to All Spaces
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const isFav = isFavorite(space.id);
  const currentHeroImage = activeImage || space.imageUrl;

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  // Acoustic dB estimation based on noise level
  const acousticDetails = {
    Silent: { db: "30–35 dB", label: "Whisper Strict", bar: "w-1/4", color: "text-[#6C8B7F]" },
    Quiet: { db: "40–45 dB", label: "Soft Ambient", bar: "w-2/4", color: "text-[#6C8B7F]" },
    Moderate: { db: "50–55 dB", label: "Gentle Murmur", bar: "w-3/4", color: "text-[#C8A07E]" },
    Lively: { db: "60–65 dB", label: "Energetic Buzz", bar: "w-full", color: "text-amber-400" },
    Energetic: { db: "60–65 dB", label: "Energetic Buzz", bar: "w-full", color: "text-amber-400" },
  }[space.noiseLevel] || { db: "40 dB", label: "Quiet", bar: "w-2/4", color: "text-[#6C8B7F]" };

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-[#EFECE6] font-sans antialiased overflow-x-hidden selection:bg-[#C8A07E]/30 selection:text-white flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 sm:pt-32 pb-20 max-w-6xl mx-auto px-4 sm:px-6 w-full space-y-8 flex-1">
        {/* Navigation Breadcrumb & Actions */}
        <div className="flex items-center justify-between">
          <Link
            href="/spaces"
            className="inline-flex items-center gap-1.5 text-xs text-[#B8B3A8] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C8A07E]" />
            <span>Back to All Spaces</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-[#B8B3A8] hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Copy link to space"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copiedLink ? "Link Copied!" : "Share"}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite(space.id)}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors cursor-pointer"
              aria-label={isFav ? "Remove from saved" : "Save space"}
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  isFav ? "fill-[#C8A07E] text-[#C8A07E]" : "text-white"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Hero Gallery Banner */}
        <div className="space-y-3">
          <div className="relative rounded-3xl overflow-hidden min-h-[360px] sm:h-96 md:h-[420px] w-full bg-zinc-900 border border-white/15 shadow-2xl group">
            <img
              src={currentHeroImage}
              alt={space.name}
              className="w-full h-full object-cover transition-all duration-500 cursor-pointer"
              onClick={() => setIsLightboxOpen(true)}
              title="Click to view full photo"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F0E] via-[#0B0F0E]/40 to-black/20 pointer-events-none" />

            {/* Top Badges & Lightbox Button */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="bronze" className="bg-[#0B0F0E]/80 backdrop-blur-md">
                  {space.category}
                </Badge>
                {/* Verified badge matching reference image design */}
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#6C8B7F]/20 text-[#82A195] border border-[#6C8B7F]/30 backdrop-blur-md">
                  <CheckCircle2 className="w-3 h-3 text-[#6C8B7F]" />
                  Verified StudySpot
                </span>
                {space.demoBadge && (
                  <span className="hidden sm:inline-block text-xs px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#B8B3A8] border border-white/10 font-medium">
                    {space.demoBadge}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-black/65 hover:bg-black/85 backdrop-blur-md border border-white/20 text-xs text-white flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg"
                title="Open photo lightbox"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#C8A07E]" />
                <span className="hidden sm:inline">Fullscreen</span>
              </button>
            </div>

            {/* Bottom Title Bar Overlay */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <div className="flex items-center gap-1 text-xs text-[#C8A07E] font-bold bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                    <Star className="w-3.5 h-3.5 fill-[#C8A07E]" />
                    <span>{space.rating.toFixed(1)}</span>
                    <span className="text-[10px] text-[#B8B3A8]">({space.reviewsCount} verified reviews)</span>
                  </div>
                  <span className="text-xs text-white bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#6C8B7F]" />
                    {space.openingHours || "08:00 AM – 10:00 PM"}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
                  {space.name}
                </h1>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <p className="text-xs sm:text-sm text-[#B8B3A8] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#6C8B7F] shrink-0" />
                    <span>{space.address}, {space.neighborhood}, {space.city}{space.state ? `, ${space.state}` : ""}</span>
                  </p>
                  <a
                    href={space.googleMapsUrl || `https://maps.google.com/?q=${space.coordinates.lat},${space.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#C8A07E] hover:text-white bg-[#C8A07E]/15 hover:bg-[#C8A07E]/30 border border-[#C8A07E]/40 px-2.5 py-0.5 rounded-lg transition-colors"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Price Pill */}
              <div className="self-start sm:self-auto text-left sm:text-right bg-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10">
                <span className="text-[10px] text-[#746F66] uppercase tracking-wider block">Standard Rate</span>
                <span className="text-2xl font-bold text-[#C8A07E]">
                  {space.hourlyRate > 0 ? `₹${space.hourlyRate} / hr` : "Free Admission"}
                </span>
              </div>
            </div>
          </div>

          {/* Thumbnail Selector Strip */}
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveImage(space.imageUrl)}
              className={`h-16 w-24 rounded-xl overflow-hidden border transition-all shrink-0 cursor-pointer ${
                currentHeroImage === space.imageUrl
                  ? "border-[#C8A07E] ring-2 ring-[#C8A07E]/40"
                  : "border-white/10 opacity-70 hover:opacity-100"
              }`}
            >
              <img src={space.imageUrl} alt="Main view" className="w-full h-full object-cover" />
            </button>
            {GALLERY_EXTRAS.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImage(img)}
                className={`h-16 w-24 rounded-xl overflow-hidden border transition-all shrink-0 cursor-pointer ${
                  currentHeroImage === img
                    ? "border-[#C8A07E] ring-2 ring-[#C8A07E]/40"
                    : "border-white/10 opacity-70 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`Gallery view ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Content Layout: Details Left (8 cols) & Booking Sticky Right (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Info Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Tagline & Overview */}
            <div className="glass-card p-6 sm:p-7 rounded-3xl border border-white/10 space-y-3">
              <h2 className="text-lg font-bold text-white">About this Workspace</h2>
              <p className="text-sm sm:text-base text-[#EFECE6] font-medium leading-relaxed">
                {space.tagline}
              </p>
              <p className="text-xs sm:text-sm text-[#B8B3A8] leading-relaxed">
                {space.description ||
                  "A thoughtfully curated study environment offering dedicated silent reading zones, ultra-fast fiber connectivity, ergonomic Herman Miller seating, and abundant electrical outlets designed for deep focus and productivity."}
              </p>
            </div>

            {/* Telemetry & Workspace Environment Metrics */}
            <div className="glass-card p-6 sm:p-7 rounded-3xl border border-white/10 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C8A07E]" />
                  <span>Productivity & Acoustic Metrics</span>
                </h3>
                <span className="text-[11px] text-[#6C8B7F] font-semibold bg-[#6C8B7F]/10 px-2.5 py-1 rounded-full border border-[#6C8B7F]/20">
                  Telemetry Monitored
                </span>
              </div>

              {/* 4 Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                  <span className="text-[10px] text-[#746F66] uppercase tracking-wider block">Acoustics</span>
                  <span className={`font-bold text-sm flex items-center gap-1.5 ${acousticDetails.color}`}>
                    <Volume2 className="w-4 h-4" />
                    {space.noiseLevel}
                  </span>
                  <span className="text-[10px] text-[#B8B3A8] block">{acousticDetails.db}</span>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                  <span className="text-[10px] text-[#746F66] uppercase tracking-wider block">Wi-Fi Bandwidth</span>
                  <span className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Wifi className="w-4 h-4 text-[#C8A07E]" />
                    {space.wifiSpeed}
                  </span>
                  <span className="text-[10px] text-[#B8B3A8] block">~4ms Latency</span>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                  <span className="text-[10px] text-[#746F66] uppercase tracking-wider block">Capacity</span>
                  <span className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#6C8B7F]" />
                    ~{space.seatingCapacity} Desks
                  </span>
                  <span className="text-[10px] text-[#B8B3A8] block">Live seat tracking</span>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1.5">
                  <span className="text-[10px] text-[#746F66] uppercase tracking-wider block">Power Outlets</span>
                  <span className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    {space.powerOutlets}
                  </span>
                  <span className="text-[10px] text-[#B8B3A8] block">At study desks</span>
                </div>
              </div>

              {/* Sound Meter Bar Graphic */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#B8B3A8]">Sound Level Spectrum:</span>
                  <span className="font-semibold text-white">{acousticDetails.label} ({acousticDetails.db})</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full bg-gradient-to-r from-[#6C8B7F] via-[#C8A07E] to-amber-400 ${acousticDetails.bar}`} />
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#746F66]">
                  <span>30 dB (Silent Reading)</span>
                  <span>45 dB (Quiet Café)</span>
                  <span>65 dB (Collaborative)</span>
                </div>
              </div>
            </div>

            {/* Amenities Grid */}
            <div className="glass-card p-6 sm:p-7 rounded-3xl border border-white/10 space-y-4">
              <h3 className="text-base font-bold text-white">Included Amenities & Services</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {space.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-2.5 text-xs text-[#EFECE6]"
                  >
                    <div className="w-6 h-6 rounded-lg bg-[#C8A07E]/20 text-[#C8A07E] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Study Etiquette */}
            <div className="p-5 rounded-3xl bg-[#C8A07E]/10 border border-[#C8A07E]/25 text-xs text-[#EFECE6] flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#C8A07E] shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <span className="font-bold text-[#C8A07E] text-sm block">StudySpot Code of Quiet Focus</span>
                <p className="text-xs text-[#B8B3A8] leading-relaxed">
                  Phones must remain on silent. Brief phone calls should be taken in outdoor garden areas or soundproof pods. Headphones required for all audio playback.
                </p>
              </div>
            </div>

            {/* Verified Reviews Section */}
            <div className="glass-card p-6 sm:p-7 rounded-3xl border border-white/10 space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#C8A07E]" />
                    <span>Verified Study Spot Reviews</span>
                  </h3>
                  <span className="text-xs text-[#746F66]">
                    Average {space.rating.toFixed(1)} out of 5 based on {space.reviewsCount} member visits
                  </span>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-[#C8A07E] font-bold text-base">
                    <Star className="w-4 h-4 fill-[#C8A07E]" />
                    <span>{space.rating.toFixed(1)} / 5.0</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {SAMPLE_REVIEWS.map((review) => (
                  <div
                    key={review.id}
                    className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={review.avatar}
                          alt={review.author}
                          className="w-9 h-9 rounded-full object-cover border border-[#C8A07E]/40"
                        />
                        <div>
                          <span className="font-bold text-sm text-white block leading-tight">{review.author}</span>
                          <span className="text-[11px] text-[#746F66]">{review.role}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-0.5 text-[#C8A07E]">
                          {Array.from({ length: Math.floor(review.rating) }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-[#C8A07E]" />
                          ))}
                        </div>
                        <span className="text-[10px] text-[#746F66]">{review.date}</span>
                      </div>
                    </div>

                    <p className="text-xs text-[#B8B3A8] leading-relaxed pt-1">
                      &quot;{review.content}&quot;
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Reservation Action Card (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4 self-start">
            <div className="glass-strong p-6 sm:p-7 rounded-3xl border border-[#C8A07E]/40 shadow-2xl space-y-5 bg-[#0F1513]">
              <div>
                <span className="text-xs font-semibold text-[#C8A07E] uppercase tracking-wider block">
                  Reserve Desk Pass
                </span>
                <h3 className="text-xl font-bold text-white mt-1">Book Your Workspace</h3>
                <p className="text-xs text-[#B8B3A8] mt-1">
                  Instant confirmation with live seating availability and digital check-in QR pass.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2.5 text-xs">
                <div className="flex items-center justify-between text-[#B8B3A8]">
                  <span>Indicative Rate</span>
                  <span className="font-semibold text-white">
                    {space.hourlyRate > 0 ? `₹${space.hourlyRate} / hour` : "Free Community Pass"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#B8B3A8]">
                  <span>Standard Slot</span>
                  <span className="font-semibold text-white">3 to 4 Hours</span>
                </div>
                <div className="flex items-center justify-between text-[#6C8B7F]">
                  <span>Prototype Booking Fee</span>
                  <span>₹0 (Waived)</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                  <span className="font-bold text-white text-sm">Estimated Total</span>
                  <span className="text-lg font-bold text-[#C8A07E]">
                    {space.hourlyRate > 0 ? `₹${space.hourlyRate * 3}` : "₹0"}
                  </span>
                </div>
              </div>

              <MotionButton
                variant="bronze"
                size="default"
                onClick={() => setBookingSpace(space)}
                className="w-full justify-center rounded-xl text-xs font-semibold py-3.5 shadow-xl cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 mr-1.5" />
                Reserve a Desk Now
              </MotionButton>

              <div className="text-center space-y-1">
                <span className="text-[11px] text-[#746F66] block">
                  Simulated digital pass • No actual payment required
                </span>
                <span className="text-[10px] text-[#6C8B7F] block">
                  ✓ Instant check-in QR pass included
                </span>
              </div>
            </div>

            {/* Quick Location Preview Card */}
            <div className="glass-card p-5 rounded-3xl border border-white/10 space-y-3">
              <span className="text-xs font-semibold text-white block">Transit & Neighborhood</span>
              <p className="text-xs text-[#B8B3A8] leading-relaxed">
                Located at {space.address}, {space.neighborhood}, {space.city}{space.state ? `, ${space.state}` : ""}. Real street coordinates verified across India with direct navigation.
              </p>
              <div className="pt-1">
                <a
                  href={space.googleMapsUrl || `https://maps.google.com/?q=${space.coordinates.lat},${space.coordinates.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#C8A07E] hover:underline inline-flex items-center gap-1 font-semibold"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#C8A07E]" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Booking Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-3.5 bg-[#0B0F0E]/95 backdrop-blur-2xl border-t border-white/15 z-40 lg:hidden flex items-center justify-between shadow-[0_-10px_25px_rgba(0,0,0,0.8)]">
        <div>
          <span className="text-[11px] text-[#B8B3A8] block">Indicative Rate</span>
          <span className="text-sm font-bold text-white">
            {space.hourlyRate > 0 ? `₹${space.hourlyRate}/hr` : "Free Admission"}
          </span>
        </div>
        <MotionButton
          variant="bronze"
          size="default"
          onClick={() => setBookingSpace(space)}
          className="rounded-xl text-xs font-semibold px-5 py-2.5 shadow-lg cursor-pointer"
        >
          <CalendarCheck className="w-4 h-4 mr-1.5" />
          Reserve Desk
        </MotionButton>
      </div>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Photo gallery lightbox"
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="absolute -top-12 right-0 sm:top-4 sm:right-4 z-10 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 transition-colors cursor-pointer"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl max-h-[75vh] w-full flex items-center justify-center bg-black">
                <img
                  src={currentHeroImage}
                  alt={space.name}
                  className="max-h-[75vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="flex items-center gap-2 mt-4 overflow-x-auto max-w-full pb-2">
                <button
                  type="button"
                  onClick={() => setActiveImage(space.imageUrl)}
                  className={`h-14 w-20 rounded-xl overflow-hidden border transition-all shrink-0 cursor-pointer ${
                    currentHeroImage === space.imageUrl
                      ? "border-[#C8A07E] ring-2 ring-[#C8A07E]/40"
                      : "border-white/20 opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={space.imageUrl} alt="Main view" className="w-full h-full object-cover" />
                </button>
                {GALLERY_EXTRAS.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`h-14 w-20 rounded-xl overflow-hidden border transition-all shrink-0 cursor-pointer ${
                      currentHeroImage === img
                        ? "border-[#C8A07E] ring-2 ring-[#C8A07E]/40"
                        : "border-white/20 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`Gallery view ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default function SpaceDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F0E] text-white flex items-center justify-center">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-2 border-[#C8A07E] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-[#B8B3A8]">Loading Space Profile...</p>
          </div>
        </div>
      }
    >
      <SpaceDetailContent />
    </Suspense>
  );
}
