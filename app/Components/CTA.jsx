"use client";

import React from "react";
import {
  FaWhatsapp,
  FaFacebookMessenger,
  FaEnvelope,
  FaCircleDot
} from "react-icons/fa6";

const CTA = () => {
  return (
    <section
      id="cta"
      className="w-full scroll-mt-20 sm:scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-36 py-12 sm:py-16 md:py-24"
    >
      {/* Handled fluid horizontal alignment paddings consistent with page architecture */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        {/* Adjusted padding parameters fluidly for smaller viewports */}
        <div className="rounded-[1.5rem] sm:rounded-[2.5rem] border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-2xl p-6 sm:p-10 md:p-16 lg:p-20 text-center relative overflow-hidden group">

          {/* Premium Ambient Background Glow Layer */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] via-transparent to-transparent opacity-70 pointer-events-none" />
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none group-hover:bg-white/[0.02] transition-colors duration-700" />

          <div className="relative z-10 max-w-3xl mx-auto">

            {/* Active Agency Brief Status Layout */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.03] mb-5 sm:mb-6">
              <FaCircleDot className="text-emerald-400 animate-pulse" size={7} />
              {/* FIXED: Replaced standard character entity string mismatch directly */}
              <span className="text-white/50 uppercase tracking-[0.2em] text-[9px] sm:text-[10px] font-semibold">
                Retainers & Project Briefs Open
              </span>
            </div>

            {/* Heading */}
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.2] sm:leading-[1.15]">
              Let’s engineer something exceptional.
            </h3>

            {/* Description */}
            <p className="mt-4 sm:mt-6 text-white/50 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed font-light">
              Partner with Frame House Creative to transform your corporate identity, deploy high-performance codebases, or produce retention-focused visual campaigns.
            </p>

            {/* Contact Action Layout Ecosystem */}
            {/* Optimized button container padding and width rendering parameters for fluid screens */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-3.5 w-full sm:w-auto">

              {/* Primary Email SLA Action Call */}
              <a
                href="mailto:framehousec@gmail.com"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-white text-black text-xs sm:text-sm font-semibold tracking-wide shadow-xl shadow-white/5 hover:bg-zinc-200 active:scale-98 transition-all duration-300"
              >
                <FaEnvelope size={13} />
                Initiate Project
              </a>

              {/* Secure Secondary WhatsApp Pipeline */}
              <a
                href="https://wa.me/8801986854479"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl border border-white/10 bg-white/5 text-white/80 text-xs sm:text-sm font-medium tracking-wide hover:bg-white/10 hover:border-white/20 active:scale-98 transition-all duration-300"
              >
                <FaWhatsapp size={14} />
                WhatsApp Secure
              </a>

              {/* Fast Direct Messenger Channel */}
              <a
                href="https://m.me/meNashif"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl border border-white/10 bg-white/5 text-white/80 text-xs sm:text-sm font-medium tracking-wide hover:bg-white/10 hover:border-white/20 active:scale-98 transition-all duration-300"
              >
                <FaFacebookMessenger size={13} />
                Messenger
              </a>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;