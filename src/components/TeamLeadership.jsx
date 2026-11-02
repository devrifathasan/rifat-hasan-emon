import React, { useState } from 'react';
import { 
  Users, 
  CalendarClock, 
  ScanSearch, 
  Fingerprint, 
  Trophy, 
  CheckCircle2, 
  Sparkles
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function TeamLeadership() {
  const { leadershipPillars } = portfolioData;
  const [activeTab, setActiveTab] = useState(0);

  const icons = [Users, CalendarClock, ScanSearch, Fingerprint];

  return (
    <section id="team-leadership" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-[#0a0507] scroll-mt-20">
      {/* Ambient Lighting */}
      <div className="absolute top-1/2 right-1/4 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#25070F]/50 rounded-full blur-[140px] sm:blur-[170px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-[#FF1744]/10 rounded-full blur-[140px] sm:blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25070F] border border-[#FF1744]/30 text-xs font-semibold uppercase tracking-wider text-[#FF1744] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744]"></span>
            06 // Team Leadership
          </div>
          <h2 className="font-display font-bold fluid-heading-section tracking-tight text-white max-w-3xl leading-tight">
            How I Lead, Coordinate, and{' '}
            <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
              Empower Creative Minds
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm lg:text-base text-[#A3A3A3] max-w-2xl font-light leading-relaxed">
            Creative excellence isn't an accident. It's the product of structured creator coordination, disciplined production timelines, and objective quality governance.
          </p>
        </div>

        {/* Leadership Architecture: Interactive Tabs & Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start mb-12 sm:mb-16">
          
          {/* Left Column: Pillar Navigation Cards */}
          <div className="lg:col-span-5 space-y-2.5 sm:space-y-3.5">
            {leadershipPillars.map((pillar, idx) => {
              const Icon = icons[idx] || Sparkles;
              const isActive = activeTab === idx;

              return (
                <button
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-3.5 sm:p-5 rounded-xl sm:rounded-2xl transition-all duration-300 flex items-start gap-3 sm:gap-4 cursor-pointer border ${
                    isActive
                      ? 'bg-gradient-to-r from-[#25070F] to-[#140409] border-[#FF1744]/60 shadow-[0_10px_25px_rgba(255,23,68,0.2)]'
                      : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.12]'
                  }`}
                >
                  <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive 
                      ? 'bg-[#FF1744] text-white shadow-[0_0_15px_rgba(255,23,68,0.5)]' 
                      : 'bg-[#25070F] text-[#A3A3A3] border border-white/[0.08]'
                  }`}>
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-display font-bold text-sm sm:text-base truncate ${isActive ? 'text-white' : 'text-[#A3A3A3]'}`}>
                        {pillar.title}
                      </h3>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744] shrink-0 ml-2"></span>}
                    </div>
                    <p className="text-xs text-[#737373] line-clamp-1 font-light">
                      {pillar.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Pillar Expanded Deep Dive */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 bg-gradient-to-br from-[#25070F]/60 via-[#120509]/80 to-[#080808] border border-[#FF1744]/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative backdrop-blur-xl">
              
              {/* Active Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF1744]/15 border border-[#FF1744]/30 text-xs font-semibold text-[#FF1744] uppercase tracking-wider mb-6">
                Operational Framework Pillar {activeTab + 1} of {leadershipPillars.length}
              </div>

              {/* Title & Description */}
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-4 tracking-tight leading-snug">
                {leadershipPillars[activeTab].title}
              </h3>

              <p className="text-sm sm:text-base text-[#A3A3A3] font-light leading-relaxed mb-8">
                {leadershipPillars[activeTab].description}
              </p>

              {/* Key Implementation Points */}
              <div className="space-y-4 pt-6 border-t border-white/[0.08]">
                <div className="text-xs uppercase tracking-wider text-[#F5F5F5] font-semibold">
                  How This Is Executed in Real Production:
                </div>
                {leadershipPillars[activeTab].bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                    <CheckCircle2 className="w-5 h-5 text-[#FF1744] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#F5F5F5] font-light leading-relaxed">
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>

              {/* Leadership Impact Summary Box */}
              <div className="mt-8 p-4 rounded-xl bg-[#25070F]/40 border border-[#FF1744]/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Trophy className="w-5 h-5 text-[#D500F9]" />
                  <span className="text-xs sm:text-sm font-medium text-[#F5F5F5]">
                    Goal: High Team Morale & Consistent Content Impact
                  </span>
                </div>
                <span className="text-[11px] text-[#A3A3A3] hidden sm:inline">Active Standard</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
