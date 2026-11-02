import React from 'react';
import { 
  Users, 
  Compass, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  TrendingUp, 
  Target, 
  BarChart3,
  ChevronRight
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Users,
  Compass,
  Sparkles,
  Layers,
  ShieldCheck,
  TrendingUp,
  Target,
  BarChart3,
};

export default function Leadership() {
  const { leadershipResponsibilities } = portfolioData;

  return (
    <section id="leadership" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-[#0a0507] scroll-mt-20">
      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#25070F]/50 rounded-full blur-[140px] sm:blur-[170px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#D500F9]/10 rounded-full blur-[140px] sm:blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 lg:mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25070F] border border-[#FF1744]/30 text-xs font-semibold uppercase tracking-wider text-[#FF1744] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744]"></span>
              02 // Leadership & Responsibilities
            </div>
            <h2 className="font-display font-bold fluid-heading-section tracking-tight text-white leading-tight">
              Strategic Leadership Across the{' '}
              <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
                Creative Spectrum
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm lg:text-base text-[#A3A3A3] max-w-md font-light leading-relaxed">
            Leading creative specialists, structuring reliable pipelines, and maintaining uncompromising quality from concept to final digital output.
          </p>
        </div>

        {/* 8 Responsibilities Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {leadershipResponsibilities.map((item, index) => {
            const Icon = iconMap[item.icon] || Sparkles;
            const indexStr = String(index + 1).padStart(2, '0');

            return (
              <div
                key={item.id}
                className="group relative rounded-2xl p-5 sm:p-7 bg-gradient-to-b from-[#25070F]/50 via-[#120409]/70 to-[#080808]/90 border border-[#FF1744]/20 hover:border-[#D500F9]/50 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_15px_35px_rgba(0,0,0,0.7)] flex flex-col justify-between backdrop-blur-md"
              >
                {/* Glow behind card on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF1744]/10 to-[#D500F9]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                <div>
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-cinematic text-xs font-bold tracking-widest text-[#FF1744] px-2.5 py-1 rounded bg-[#FF1744]/10 border border-[#FF1744]/20">
                      {indexStr}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-[#25070F] border border-[#FF1744]/30 flex items-center justify-center text-white group-hover:text-[#FF1744] group-hover:border-[#D500F9]/60 group-hover:scale-105 transition-all shadow-[0_0_15px_rgba(255,23,68,0.15)]">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-xl text-white mb-3 tracking-tight group-hover:text-[#F5F5F5] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-[#A3A3A3] font-light leading-relaxed mb-6">
                    {item.summary}
                  </p>
                </div>

                {/* Key Focus Points */}
                <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
                  <div className="text-[10px] uppercase tracking-wider text-[#737373] font-semibold">
                    Core Priorities
                  </div>
                  {item.keyFocus.map((focus, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-[#F5F5F5] font-light">
                      <ChevronRight className="w-3.5 h-3.5 text-[#FF1744] shrink-0 mt-0.5 group-hover:text-[#D500F9] transition-colors" />
                      <span className="leading-tight">{focus}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
