import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { WhatsAppIcon } from './FloatingWhatsApp';

export default function Hero() {
  const { personal, contact } = portfolioData;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-hidden"
    >
      {/* Subtle Cinematic Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft Red Ambient Top-Left */}
        <div className="absolute top-1/4 left-1/6 w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] bg-[#FF1744]/10 rounded-full blur-[120px] sm:blur-[140px]"></div>
        {/* Soft Magenta Glow Top-Right */}
        <div className="absolute top-1/3 right-1/10 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-[#D500F9]/10 rounded-full blur-[130px] sm:blur-[150px]"></div>
        {/* Dark Burgundy Core */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] sm:w-[700px] h-[280px] sm:h-[350px] bg-[#25070F]/45 rounded-full blur-[140px] sm:blur-[160px]"></div>
        {/* Low-Contrast Grid Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] sm:bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_45%,#000_70%,transparent_100%)] opacity-25"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Identity, Tagline, Introduction & 3 CTA Buttons */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left min-w-0">
            
            {/* 1. Compact Designation Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#25070F]/70 border border-[#FF1744]/30 text-[9px] xs:text-[10px] sm:text-[11px] font-semibold tracking-wider sm:tracking-widest text-[#F5F5F5] uppercase mb-5 sm:mb-6 w-fit mx-auto lg:mx-0 shadow-[0_0_15px_rgba(255,23,68,0.12)] backdrop-blur-md max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744] shadow-[0_0_6px_rgba(255,23,68,0.8)] shrink-0"></span>
              <span className="truncate">CREATIVE CONTENT TEAM LEAD • PROGOZONE</span>
            </div>

            {/* 2. Executive Typography Name with Fluid clamp() Sizing */}
            <h1 className="font-display font-extrabold fluid-heading-hero tracking-tight text-white mb-4 sm:mb-5 uppercase break-words">
              <span className="block">RIFAT</span>
              <span className="block">
                HASAN <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">EMON</span>
              </span>
            </h1>

            {/* 3. Professional Tagline */}
            <div className="mb-5 sm:mb-6">
              <p className="font-cinematic text-base xs:text-lg sm:text-xl lg:text-2xl text-[#F5F5F5] font-medium italic tracking-wide leading-snug">
                "Leading Creative Minds.<br className="hidden sm:inline" /> Building Digital Impact."
              </p>
            </div>

            {/* 4. Professional Introduction (Exact Text Requested) */}
            <p className="text-xs xs:text-sm sm:text-base text-[#A3A3A3] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7 sm:mb-8 font-light">
              I am Rifat Hasan Emon, a Creative Content Team Lead at{' '}
              <span className="text-white font-medium border-b border-[#FF1744]/50 pb-0.5">
                Progozone
              </span>
              . I lead creative teams, develop content strategies, manage production workflows, and ensure high-quality digital content that drives engagement and growth.
            </p>

            {/* 5. Call-to-Action Buttons (3 Distinct Buttons with Consistent Height) */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 w-full">
              
              {/* PRIMARY: View My Work → */}
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto h-11 sm:h-12 px-5 sm:px-6 rounded-xl bg-gradient-to-r from-[#25070F] via-[#3a0b18] to-[#25070F] hover:from-[#350a15] hover:to-[#450d1b] text-white font-semibold text-xs sm:text-sm tracking-wide border border-[#FF1744]/50 hover:border-[#FF1744] shadow-[0_0_20px_rgba(255,23,68,0.25)] hover:shadow-[0_0_25px_rgba(255,23,68,0.4)] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 text-[#FF1744] group-hover:translate-x-1 transition-transform" />
              </button>

              {/* SECONDARY: Chat on WhatsApp */}
              <a
                href={contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto h-11 sm:h-12 px-4 sm:px-5 rounded-xl bg-emerald-950/30 hover:bg-emerald-900/40 text-white font-semibold text-xs sm:text-sm tracking-wide border border-[#25D366]/40 hover:border-[#25D366] shadow-[0_0_15px_rgba(37,211,102,0.15)] hover:shadow-[0_0_22px_rgba(37,211,102,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer backdrop-blur-md"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>

              {/* TERTIARY: Let's Connect ↗ */}
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto h-11 sm:h-12 px-4 sm:px-5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] text-[#F5F5F5] font-semibold text-xs sm:text-sm tracking-wide border border-white/[0.12] hover:border-[#FF1744]/60 transition-all duration-300 flex items-center justify-center gap-1.5 group cursor-pointer backdrop-blur-md"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="w-4 h-4 text-[#A3A3A3] group-hover:text-[#FF1744] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </button>

            </div>

          </div>

          {/* RIGHT COLUMN: Large Professional Portrait with Executive Cinematic Framing */}
          <div className="lg:col-span-5 flex justify-center items-center relative mt-6 lg:mt-0 w-full">
            <div className="relative w-full max-w-[280px] xs:max-w-[340px] sm:max-w-[410px] lg:max-w-none">
              
              {/* Soft Atmospheric Glow Behind Portrait */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#FF1744]/20 via-[#25070F]/40 to-[#D500F9]/20 rounded-3xl blur-2xl opacity-60 pointer-events-none"></div>

              {/* Portrait Container Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-white/[0.09] bg-[#0c0407]/90 shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-2 sm:p-2.5 backdrop-blur-xl">
                
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#14050a]">
                  <img
                    src={personal.portraitImage}
                    alt={personal.name}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-top sm:object-center filter brightness-[1.02] contrast-[1.04] transition-transform duration-700 hover:scale-105"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/assets/rifatprogo.jpg";
                    }}
                  />

                  {/* Cinematic Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent opacity-75"></div>

                  {/* Floating Compact Identification Badge */}
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 p-2.5 sm:p-3 rounded-xl bg-[#080808]/85 backdrop-blur-md border border-white/[0.08] shadow-lg flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[9px] sm:text-[10px] text-[#A3A3A3] uppercase tracking-wider font-medium truncate">Verified Designation</div>
                      <div className="text-xs sm:text-xs font-bold text-white tracking-wide truncate">Creative Content Team Lead</div>
                    </div>
                    <span className="text-[9px] sm:text-[9.5px] px-2 py-0.5 rounded bg-[#FF1744]/15 text-[#FF1744] font-semibold border border-[#FF1744]/25 shrink-0">
                      PROGOZONE
                    </span>
                  </div>

                  {/* Subtle Red Beacon Indicator */}
                  <div className="absolute top-3 right-3 px-2 sm:px-2.5 py-1 rounded-full bg-[#080808]/80 backdrop-blur-md border border-white/[0.08] text-[9px] sm:text-[10px] font-medium text-[#F5F5F5] flex items-center gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744] animate-pulse"></span>
                    Current Role
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
