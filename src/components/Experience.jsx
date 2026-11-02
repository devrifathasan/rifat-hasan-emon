import React from 'react';
import { 
  Building2, 
  Users, 
  Compass, 
  Layers, 
  ShieldCheck, 
  Palette, 
  TrendingUp,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Users,
  Compass,
  Layers,
  ShieldCheck,
  Palette,
  TrendingUp,
};

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-[#090507] scroll-mt-20">
      {/* Background Ambient Lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-[#25070F]/50 rounded-full blur-[140px] sm:blur-[170px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-[#D500F9]/10 rounded-full blur-[140px] sm:blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25070F] border border-[#FF1744]/30 text-xs font-semibold uppercase tracking-wider text-[#FF1744] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744]"></span>
            Professional Experience
          </div>
          <h2 className="font-display font-bold fluid-heading-section tracking-tight text-white max-w-3xl leading-tight">
            Current Workplace &{' '}
            <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
              Creative Leadership
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm lg:text-base text-[#A3A3A3] max-w-2xl font-light leading-relaxed">
            Verified leadership role spearheading content creation, creative pipelines, and multi-format production at Progozone.
          </p>
        </div>

        {/* Two-Column Experience Architecture: 60% Left / 40% Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* LEFT SIDE: 60% WIDTH (lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-[#25070F]/60 via-[#130509]/80 to-[#080808] border border-[#FF1744]/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            
            <div>
              {/* Company Header & Position */}
              <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#25070F] to-[#120408] border border-[#FF1744]/40 flex items-center justify-center text-[#FF1744] shadow-[0_0_20px_rgba(255,23,68,0.25)] shrink-0">
                    <Building2 className="w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-0.5">
                      <h3 className="font-display font-extrabold text-xl sm:text-2xl lg:text-3xl text-white tracking-tight uppercase">
                        {experience.company}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        {experience.employmentStatus}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
                      {experience.position}
                    </div>
                  </div>
                </div>
              </div>

              {/* Role Scope Callout */}
              <div className="my-6 p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                <div className="text-[10px] uppercase tracking-wider text-[#FF1744] font-semibold mb-1.5">
                  Role Scope
                </div>
                <p className="text-xs sm:text-sm text-[#F5F5F5] font-light leading-relaxed">
                  "{experience.scope}"
                </p>
              </div>

              {/* Key Responsibilities: Two-Column Grid */}
              <div className="pt-2">
                <div className="text-[11px] uppercase tracking-wider text-[#737373] font-semibold mb-4 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF1744]" />
                  <span>Key Responsibilities</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                  {experience.responsibilities.map((item) => {
                    const Icon = iconMap[item.icon] || CheckCircle2;

                    return (
                      <div
                        key={item.number}
                        className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#FF1744]/40 hover:bg-[#25070F]/30 transition-all duration-300 flex flex-col justify-between group"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-cinematic text-[11px] font-bold text-[#FF1744] px-1.5 py-0.5 rounded bg-[#FF1744]/10 border border-[#FF1744]/20">
                            {item.number}
                          </span>
                          <div className="w-7 h-7 rounded-lg bg-[#25070F] border border-[#FF1744]/25 flex items-center justify-center text-[#FF1744] group-hover:border-[#D500F9]/50 group-hover:text-[#D500F9] transition-colors">
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        <div>
                          <h4 className="font-display font-bold text-xs sm:text-sm text-white mb-1 group-hover:text-[#F5F5F5]">
                            {item.title}
                          </h4>
                          <p className="text-[11px] sm:text-xs text-[#A3A3A3] font-light leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE: 40% WIDTH (lg:col-span-5) – Professional Portrait from rifatprogo.jpg */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[340px] xs:max-w-[380px] sm:max-w-[440px] lg:max-w-none h-full flex flex-col justify-center">
              
              {/* Soft Ambient Glow Behind Portrait */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#FF1744]/25 via-[#25070F]/45 to-[#D500F9]/25 rounded-3xl blur-2xl opacity-60 pointer-events-none"></div>

              {/* Portrait Container Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-white/[0.09] bg-[#0c0407]/90 shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-2 sm:p-2.5 backdrop-blur-xl h-full flex flex-col">
                
                <div className="relative aspect-[3/4] sm:aspect-[3/4] lg:h-full rounded-2xl overflow-hidden bg-[#14050a] min-h-[380px] sm:min-h-[460px]">
                  <img
                    src={experience.image}
                    alt="Rifat Hasan Emon - Creative Content Team Lead at Progozone"
                    className="w-full h-full object-cover object-top filter brightness-[1.02] contrast-[1.04] transition-transform duration-700 hover:scale-105"
                    onError={(e) => {
                      // Fallback to existing portrait if path varies
                      e.target.onerror = null;
                      e.target.src = "/assets/rifat-portrait.png";
                    }}
                  />

                  {/* Cinematic Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent opacity-75"></div>

                  {/* Floating Compact Identification Badge */}
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 p-3 rounded-xl bg-[#080808]/85 backdrop-blur-md border border-white/[0.08] shadow-lg flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[9.5px] text-[#A3A3A3] uppercase tracking-wider font-medium truncate">
                        Verified Workplace
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white tracking-wide truncate">
                        Creative Content Team Lead
                      </div>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded bg-[#FF1744]/15 text-[#FF1744] font-semibold border border-[#FF1744]/25 shrink-0">
                      PROGOZONE
                    </span>
                  </div>

                  {/* Top Status Tag */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#080808]/80 backdrop-blur-md border border-white/[0.08] text-[10px] font-medium text-[#F5F5F5] flex items-center gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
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
