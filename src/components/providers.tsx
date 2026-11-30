"use client";

import React from "react";
import { AppProvider } from "@/context/app-context";
import { AuthModal } from "@/components/modals/auth-modal";
import { BookingModal } from "@/components/modals/booking-modal";
import { SavedDrawer } from "@/components/drawers/saved-drawer";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      {children}
      <AuthModal />
      <BookingModal />
      <SavedDrawer />
    </AppProvider>
  );
}
