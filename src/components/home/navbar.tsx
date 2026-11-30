"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Menu,
  X,
  Compass,
  MapPin,
  HelpCircle,
  LogIn,
  ArrowRight,
  Heart,
  CalendarCheck,
  LogOut,
  UserCheck,
  Home,
  Building2,
  LayoutDashboard
} from "lucide-react";
import { MotionButton } from "@/components/ui/button";
import { springGentle } from "@/lib/animations";
import { useApp } from "@/context/app-context";

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const lastScrollY = React.useRef(0);
  const scrollThreshold = 12; // Min scroll distance in px to trigger hide/show

  useEffect(() => {
    setMounted(true);
  }, []);

  const shouldReduceMotion = useReducedMotion();
  const pathname = usePathname();
  const router = useRouter();

  const {
    currentUser,
    logout,
    setAuthModalOpen,
    setSavedDrawerOpen,
    setSavedDrawerTab,
    favorites,
    bookings,
  } = useApp();

  useEffect(() => {
    lastScrollY.current = typeof window !== "undefined" ? window.scrollY : 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // 1. Scrolled background styling threshold
      setIsScrolled(currentScrollY > 20);

      // 2. Always show at top of page
      if (currentScrollY <= 30) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // 3. Keep navbar visible if mobile drawer is actively open
      if (mobileMenuOpen) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // 4. Calculate delta and check threshold to prevent rapid jitter
      const delta = currentScrollY - lastScrollY.current;
      if (Math.abs(delta) < scrollThreshold) {
        return;
      }

      if (delta > 0) {
        // Scrolling DOWN -> Slide navbar up and out of viewport
        setIsVisible(false);
        setUserDropdownOpen(false);
      } else {
        // Scrolling UP -> Slide navbar back down into viewport
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  // Route change handler: always restore navbar visibility and reset open menus
  useEffect(() => {
    setIsVisible(true);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const isExplorePage = pathname === "/spaces" || pathname.startsWith("/spaces/");

  const navLinks = [
    { label: "Home", href: "/", icon: Home, isRoute: true },
    { label: "Explore Spaces", href: "/spaces", icon: Compass, isRoute: true },
    { label: "Categories", href: isExplorePage ? "/#categories" : "#categories", icon: Compass, isRoute: isExplorePage },
    { label: "Map Discovery", href: isExplorePage ? "/#map-discovery" : "#map-discovery", icon: MapPin, isRoute: isExplorePage },
    { label: "How It Works", href: isExplorePage ? "/#how-it-works" : "#how-it-works", icon: HelpCircle, isRoute: isExplorePage },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: typeof navLinks[0]) => {
    setMobileMenuOpen(false);
    if (!link.isRoute && link.href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(link.href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleOpenSaved = (tab: "saved" | "bookings") => {
    setSavedDrawerTab(tab);
    setSavedDrawerOpen(true);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={shouldReduceMotion ? false : { y: -20, opacity: 0 }}
        animate={{
          y: isVisible ? 0 : shouldReduceMotion ? 0 : -120,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        onFocusCapture={() => setIsVisible(true)}
        className={`fixed top-3 sm:top-4 left-0 right-0 z-40 max-w-7xl mx-auto px-4 sm:px-6 transition-all ${
          isVisible ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`rounded-2xl px-4 py-3 sm:py-3.5 flex items-center justify-between transition-all duration-300 border ${
            isScrolled
              ? "bg-[#0B0F0E]/95 backdrop-blur-2xl border-white/15 shadow-[0_16px_36px_rgba(0,0,0,0.7)]"
              : "glass-nav shadow-xl"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#C8A07E]/15 border border-[#C8A07E]/30 text-[#C8A07E] flex items-center justify-center transition-transform group-hover:scale-105 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-base sm:text-lg tracking-tight text-white block leading-none">
                StudySpot
              </span>
              <span className="text-[10px] text-[#B8B3A8] font-medium tracking-wide whitespace-nowrap block mt-0.5">
                Smart Study Spaces
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links - visible on large screens */}
          <div className="hidden lg:flex items-center gap-1 text-xs lg:text-sm font-medium whitespace-nowrap">
            {navLinks
              .filter((link) => link.label !== "Home" && link.label !== "Explore Spaces")
              .map((link) => {
                const isActive = link.href === "/spaces" ? isExplorePage : pathname === link.href;

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap ${
                      isActive
                        ? "text-[#C8A07E] bg-white/[0.08] font-semibold"
                        : "text-[#B8B3A8] hover:text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
          </div>

          {/* Action Buttons & Profile */}
          <div className="hidden md:flex items-center gap-2 whitespace-nowrap shrink-0">
            {/* Saved Spaces Drawer Trigger */}
            <button
              type="button"
              onClick={() => handleOpenSaved("saved")}
              className="relative p-2 rounded-xl text-[#B8B3A8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              title="Saved Spaces & Passes"
              aria-label="View saved spaces and passes"
            >
              <Heart className={`w-5 h-5 ${mounted && favorites.length > 0 ? "text-[#C8A07E]" : ""}`} />
              {mounted && favorites.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#C8A07E] text-[#0B0F0E] text-[10px] font-bold flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Reservations Trigger */}
            <button
              type="button"
              onClick={() => handleOpenSaved("bookings")}
              className="relative p-2 rounded-xl text-[#B8B3A8] hover:text-white hover:bg-white/5 transition-colors cursor-pointer mr-0.5"
              title="My Reservations"
              aria-label="View my reservations"
            >
              <CalendarCheck className="w-5 h-5" />
              {mounted && bookings.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#6C8B7F] text-white text-[10px] font-bold flex items-center justify-center">
                  {bookings.length}
                </span>
              )}
            </button>

            {/* Auth Button or User Profile */}
            {mounted && currentUser ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover border border-[#C8A07E]/50 shrink-0"
                  />
                  <div className="text-left text-xs whitespace-nowrap">
                    <span className="font-semibold text-white block leading-tight">{currentUser.name}</span>
                    <span className="text-[10px] text-[#C8A07E] block leading-none capitalize">
                      {currentUser.role}
                    </span>
                  </div>
                </button>

                {/* Dropdown with high opacity to prevent background bleed-through */}
                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      onClick={() => setUserDropdownOpen(false)}
                      className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#111614] p-2 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.85)] z-50 space-y-1"
                    >
                      <div className="px-3 py-2 border-b border-white/10">
                        <span className="text-[10px] text-[#746F66] uppercase block">Signed in as</span>
                        <span className="text-xs font-semibold text-white truncate block">
                          {currentUser.email}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenSaved("saved")}
                        className="w-full text-left px-3 py-2 text-xs text-[#B8B3A8] hover:text-white hover:bg-white/5 rounded-xl flex items-center gap-2 cursor-pointer"
                      >
                        <Heart className="w-3.5 h-3.5 text-[#C8A07E]" />
                        <span>Saved Spaces ({favorites.length})</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenSaved("bookings")}
                        className="w-full text-left px-3 py-2 text-xs text-[#B8B3A8] hover:text-white hover:bg-white/5 rounded-xl flex items-center gap-2 cursor-pointer"
                      >
                        <CalendarCheck className="w-3.5 h-3.5 text-[#6C8B7F]" />
                        <span>My Reservations ({bookings.length})</span>
                      </button>
                      {currentUser.role === "student" && (
                        <Link
                          href="/student/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="w-full text-left px-3 py-2 text-xs text-[#C8A07E] hover:text-white hover:bg-white/5 rounded-xl flex items-center gap-2 cursor-pointer font-medium"
                        >
                          <LayoutDashboard className="w-3.5 h-3.5 text-[#C8A07E]" />
                          <span>Student Dashboard</span>
                        </Link>
                      )}
                      {currentUser.role === "host" && (
                        <Link
                          href="/host/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="w-full text-left px-3 py-2 text-xs text-[#C8A07E] hover:text-white hover:bg-white/5 rounded-xl flex items-center gap-2 cursor-pointer font-medium"
                        >
                          <LayoutDashboard className="w-3.5 h-3.5 text-[#C8A07E]" />
                          <span>Host Dashboard</span>
                        </Link>
                      )}
                      <Link
                        href="/list-space"
                        onClick={() => setUserDropdownOpen(false)}
                        className="w-full text-left px-3 py-2 text-xs text-[#C8A07E] hover:text-white hover:bg-white/5 rounded-xl flex items-center gap-2 cursor-pointer font-medium"
                      >
                        <Building2 className="w-3.5 h-3.5" />
                        <span>{currentUser.role === "host" ? "List Your Space (Host)" : "Host Portal / List Space"}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setAuthModalOpen(true)}
                        className="w-full text-left px-3 py-2 text-xs text-[#B8B3A8] hover:text-white hover:bg-white/5 rounded-xl flex items-center gap-2 cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5 text-[#C8A07E]" />
                        <span>Switch Persona</span>
                      </button>
                      <div className="pt-1 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl flex items-center gap-2 cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : mounted ? (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="text-sm font-medium text-[#B8B3A8] hover:text-white px-3 py-2 rounded-xl hover:bg-white/5 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <LogIn className="w-4 h-4 text-[#C8A07E]" />
                <span>Sign In</span>
              </button>
            ) : (
              <div className="w-20 h-8 opacity-0" />
            )}

            {currentUser?.role === "host" && pathname !== "/list-space" && (
              <Link
                href="/list-space"
                className="hidden xl:inline-flex px-2.5 py-1.5 rounded-xl bg-[#C8A07E]/15 hover:bg-[#C8A07E]/25 border border-[#C8A07E]/40 text-[#C8A07E] text-xs font-semibold items-center gap-1.5 transition-colors"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>List Space</span>
              </Link>
            )}

            <MotionButton
              variant="bronze"
              size="default"
              onClick={() => {
                if (pathname === "/spaces") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  router.push("/spaces");
                }
              }}
              className="rounded-xl shadow-lg text-xs"
            >
              Explore Spaces <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </MotionButton>
          </div>

          {/* Mobile Menu & Drawer Buttons */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleOpenSaved("saved")}
              className="relative p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
              aria-label="View saved spots"
            >
              <Heart className={`w-4 h-4 ${favorites.length > 0 ? "text-[#C8A07E]" : ""}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#C8A07E] text-[#0B0F0E] text-[9px] font-bold flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md md:hidden pt-20 px-4 sm:px-6 flex flex-col justify-start pb-8 overflow-y-auto"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={springGentle}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Menu"
              className="bg-[#111614] rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xl border border-white/20"
            >
              {/* Header with Close Button */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#C8A07E]/20 text-[#C8A07E] flex items-center justify-center">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-sm text-white">StudySpot Navigation</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#B8B3A8] hover:text-white transition-colors cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {/* If user logged in, show user info header in mobile menu */}
              {currentUser && (
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#C8A07E]"
                    />
                    <div>
                      <span className="font-bold text-sm text-white block">{currentUser.name}</span>
                      <span className="text-[10px] text-[#C8A07E] uppercase tracking-wider font-semibold">
                        {currentUser.role}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="p-2 text-xs text-red-400 hover:text-red-300"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = link.href === "/spaces" ? isExplorePage : pathname === link.href;

                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${
                        isActive
                          ? "bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/30"
                          : "text-[#EFECE6] hover:bg-white/10"
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#C8A07E]" />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}

                {currentUser?.role === "student" && (
                  <Link
                    href="/student/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${
                      pathname === "/student/dashboard"
                        ? "bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/30"
                        : "text-[#C8A07E] hover:bg-[#C8A07E]/10"
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#C8A07E]" />
                    <span>Student Dashboard</span>
                  </Link>
                )}
                {currentUser?.role === "host" && (
                  <Link
                    href="/host/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${
                      pathname === "/host/dashboard"
                        ? "bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/30"
                        : "text-[#C8A07E] hover:bg-[#C8A07E]/10"
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#C8A07E]" />
                    <span>Host Dashboard</span>
                  </Link>
                )}
                <Link
                  href="/list-space"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-sm font-medium ${
                    pathname === "/list-space"
                      ? "bg-[#C8A07E]/20 text-[#C8A07E] border border-[#C8A07E]/30"
                      : "text-[#C8A07E] hover:bg-[#C8A07E]/10"
                  }`}
                >
                  <Building2 className="w-4 h-4 text-[#C8A07E]" />
                  <span>List Your Space (Host Portal)</span>
                </Link>
              </div>

              {/* Hub Shortcuts */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => handleOpenSaved("saved")}
                  className="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Heart className="w-3.5 h-3.5 text-[#C8A07E]" />
                  <span>Saved (<span suppressHydrationWarning>{favorites.length}</span>)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenSaved("bookings")}
                  className="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CalendarCheck className="w-3.5 h-3.5 text-[#6C8B7F]" />
                  <span>Passes (<span suppressHydrationWarning>{bookings.length}</span>)</span>
                </button>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-2.5">
                {!currentUser ? (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthModalOpen(true);
                    }}
                    className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogIn className="w-4 h-4 text-[#C8A07E]" />
                    Sign In (Demo Personas)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setAuthModalOpen(true);
                    }}
                    className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-white flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <UserCheck className="w-4 h-4 text-[#C8A07E]" />
                    Switch Persona
                  </button>
                )}

                <MotionButton
                  variant="bronze"
                  size="default"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (pathname !== "/spaces") router.push("/spaces");
                  }}
                  className="w-full justify-center rounded-xl text-xs"
                >
                  Explore All Spaces
                </MotionButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
