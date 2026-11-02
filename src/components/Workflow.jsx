import React from 'react';
import { 
  Search, 
  Calendar, 
  GitFork, 
  Palette, 
  CheckCheck, 
  BarChart, 
  Sparkles
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const stepIcons = [Search, Calendar, GitFork, Palette, CheckCheck, BarChart];

export default function Workflow() {
  const { workflow } = portfolioData;

  return (
    <section id="workflow" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-[#0a0507] scroll-mt-20">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] sm:w-[800px] h-[300px] sm:h-[400px] bg-[#25070F]/50 rounded-full blur-[140px] sm:blur-[170px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25070F] border border-[#FF1744]/30 text-xs font-semibold uppercase tracking-wider text-[#FF1744] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744]"></span>
            04 // My Workflow
          </div>
          <h2 className="font-display font-bold fluid-heading-section tracking-tight text-white max-w-3xl leading-tight">
            The 6-Step Creative{' '}
            <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
              Production Process
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm lg:text-base text-[#A3A3A3] max-w-2xl font-light leading-relaxed">
            From raw spark to polished distribution — a structured framework ensuring predictable velocity, creative integrity, and audience resonance.
          </p>
        </div>

        {/* 6 Steps Sequential Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 relative">
          
          {workflow.map((item, idx) => {
            const Icon = stepIcons[idx] || Sparkles;

            return (
              <div
                key={item.step}
                className="group relative rounded-2xl p-5 sm:p-7 bg-gradient-to-br from-[#25070F]/50 via-[#130509]/75 to-[#080808]/90 border border-[#FF1744]/20 hover:border-[#D500F9]/60 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_15px_35px_rgba(0,0,0,0.7)] flex flex-col justify-between backdrop-blur-md"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FF1744]/10 via-transparent to-[#D500F9]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                <div>
                  {/* Step Number & Icon Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <span className="font-cinematic font-extrabold text-2xl sm:text-3xl bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
                        {item.step}
                      </span>
                      <span className="text-[10px] font-semibold tracking-wider text-[#A3A3A3] uppercase px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08]">
                        Step {idx + 1}
                      </span>
                    </div>

                    <div className="w-11 h-11 rounded-xl bg-[#25070F] border border-[#FF1744]/30 flex items-center justify-center text-white group-hover:text-[#FF1744] group-hover:border-[#D500F9]/60 transition-all shadow-[0_0_12px_rgba(255,23,68,0.2)]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Phase Subtitle */}
                  <div className="text-[11px] font-medium text-[#FF1744] uppercase tracking-wider mb-2">
                    {item.phase}
                  </div>

                  {/* Step Title */}
                  <h3 className="font-display font-bold text-xl text-white mb-3 tracking-tight group-hover:text-[#F5F5F5] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  {/* Step Summary */}
                  <p className="text-xs sm:text-sm text-[#A3A3A3] font-light leading-relaxed mb-6">
                    {item.summary}
                  </p>
                </div>

                {/* Key Deliverables Tag Container */}
                <div className="pt-4 border-t border-white/[0.08]">
                  <div className="text-[10px] uppercase tracking-wider text-[#737373] font-semibold mb-2">
                    Key Outputs & Checkpoints
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.deliverables.map((deliv, dIdx) => (
                      <span
                        key={dIdx}
                        className="text-[11px] px-2 py-0.5 rounded bg-white/[0.03] text-[#F5F5F5] border border-white/[0.06] font-light"
                      >
                        {deliv}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
