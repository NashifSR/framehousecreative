import React from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

const CTA = () => {
  return (
    <section
      id="cta"
      className="w-full scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-36"
    >
      <div className="rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 md:p-14 relative overflow-hidden">

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-transparent opacity-60" />

        <div className="relative z-10">

          {/* Header */}
          <div className="text-center">
            <p className="text-white/40 uppercase tracking-[0.3em] text-xs mb-4">
              Let{"'"}s work together
            </p>

            <h3 className="text-3xl md:text-5xl font-semibold leading-tight max-w-3xl mx-auto text-white/90">
              Have a project in mind?
            </h3>

            <p className="mt-5 text-white/50 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Whether you need a website, branding, graphic design, or digital
              content, Frame House Creative can help turn your ideas into
              something modern, clean, and impactful.
            </p>
          </div>

          {/* Services */}
          <div className="mt-7 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-white/40">
            <span>Web Design</span>
            <span className="text-white/15">•</span>
            <span>Web Development</span>
            <span className="text-white/15">•</span>
            <span>Graphic Design</span>
            <span className="text-white/15">•</span>
            <span>Branding</span>
            <span className="text-white/15">•</span>
            <span>Video Editing</span>
            <span className="text-white/15">•</span>
            <span>Digital Marketing</span>
          </div>

          {/* Contact Options */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">

            {/* Email */}
            <div className="rounded-3xl border border-white/10 bg-black/10 p-6 hover:bg-white/5 transition">
              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white/70 shrink-0">
                  <FaEnvelope />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-white/30">
                    Email
                  </p>

                  <p className="mt-1 text-white/80 font-medium break-all">
                    framehousec@gmail.com
                  </p>

                  <p className="mt-1 text-sm text-white/40">
                    For project inquiries and detailed discussions.
                  </p>

                  <a
                    href="mailto:framehousec@gmail.com"
                    className="inline-flex items-center mt-4 px-5 py-2.5 rounded-xl bg-white text-black text-sm font-medium hover:scale-105 transition"
                  >
                    Send Email
                  </a>
                </div>

              </div>
            </div>

            {/* WhatsApp */}
            <div className="rounded-3xl border border-white/10 bg-black/10 p-6 hover:bg-white/5 transition">
              <div className="flex items-start gap-4">

                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white/70 shrink-0">
                  <FaWhatsapp />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-white/30">
                    WhatsApp
                  </p>

                  <p className="mt-1 text-white/80 font-medium">
                    +880 1986-854479
                  </p>

                  <p className="mt-1 text-sm text-white/40">
                    For quick questions and direct communication.
                  </p>

                  <a
                    href="https://wa.me/8801986854479"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center mt-4 px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white/70 text-sm font-medium hover:bg-white/10 transition"
                  >
                    Open WhatsApp
                  </a>
                </div>

              </div>
            </div>

          </div>

          {/* Closing Text */}
          <p className="mt-8 text-center text-sm text-white/30">
            Have questions, ideas, or a project you{"'"}d like to discuss?
            We{"'"}d love to hear from you.
          </p>

        </div>
      </div>
    </section>
  );
};

export default CTA;