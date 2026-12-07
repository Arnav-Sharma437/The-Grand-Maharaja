"use client";

import React from "react";
import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function MobileStickyBar() {
  const phoneHref = `tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`;

  return (
    <aside
      aria-label="Quick Actions"
      className="lg:hidden fixed bottom-5 right-4 z-50 flex flex-col items-end gap-2.5 pb-[env(safe-area-inset-bottom)]"
    >
      {/* Floating Call Number Icon Pill */}
      <a
        href={phoneHref}
        className="inline-flex items-center gap-2 h-11 px-3.5 bg-[#0D0C0A]/95 hover:bg-[#181511] text-[#F5F1EB] border border-[#D4AF37]/50 rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.65)] backdrop-blur-md active:scale-95 transition-all"
        aria-label={`Call ${SITE_CONFIG.contact.displayPhone}`}
      >
        <span className="w-7 h-7 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
          <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
        </span>
        <span className="text-[11px] font-semibold tracking-wide whitespace-nowrap">
          {SITE_CONFIG.contact.displayPhone}
        </span>
      </a>

      {/* Floating Book a Table Icon Pill */}
      <Link
        href="/contact#book-table"
        className="shimmer-hover inline-flex items-center gap-2 h-11 px-4 bg-gradient-to-r from-[#8C6E2E] via-[#A38137] to-[#8C6E2E] hover:from-[#A38137] hover:to-[#8C6E2E] text-white rounded-full shadow-[0_8px_24px_rgba(140,110,46,0.5)] active:scale-95 transition-all"
        aria-label="Book a Table"
      >
        <CalendarCheck className="w-4 h-4 shrink-0" />
        <span className="text-[11px] font-bold uppercase tracking-wider whitespace-nowrap">
          Book a Table
        </span>
      </Link>
    </aside>
  );
}

export default MobileStickyBar;
