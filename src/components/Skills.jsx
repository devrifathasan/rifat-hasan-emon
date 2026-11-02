import React, { useState, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.getElementById('skills');
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.8) {
          setAnimated(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-[#080808] scroll-mt-20">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-0 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#FF1744]/10 rounded-full blur-[140px] sm:blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#25070F]/60 rounded-full blur-[140px] sm:blur-[170px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25070F] border border-[#FF1744]/30 text-xs font-semibold uppercase tracking-wider text-[#FF1744] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744]"></span>
            03 // My Skills
          </div>
          <h2 className="font-display font-bold fluid-heading-section tracking-tight text-white max-w-3xl leading-tight">
            Professional Competencies &{' '}
            <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
              Creative Mastery
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm lg:text-base text-[#A3A3A3] max-w-2xl font-light leading-relaxed">
            A balanced fusion of strategic content architecture, creative direction, and operational coordination designed to build lasting digital impact.
          </p>
        </div>

        {/* 8 Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {skills.map((skill, idx) => {
            return (
              <div
                key={idx}
                className="group relative rounded-2xl p-5 sm:p-8 bg-gradient-to-br from-[#25070F]/45 via-[#110408]/70 to-[#080808]/90 border border-[#FF1744]/20 hover:border-[#D500F9]/50 transition-all duration-300 hover:-translate-y-1 shadow-[0_15px_35px_rgba(0,0,0,0.7)] backdrop-blur-md"
              >
                {/* Glow backdrop on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF1744]/5 via-transparent to-[#D500F9]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                <div className="relative z-10">
                  {/* Skill Category & Name Header */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D500F9] px-2.5 py-0.5 rounded-full bg-[#D500F9]/10 border border-[#D500F9]/20">
                      {skill.category}
                    </span>
                    <span className="font-cinematic font-bold text-base sm:text-lg text-white">
                      {skill.percentage}%
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2 group-hover:text-[#F5F5F5] transition-colors">
                    {skill.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A3A3A3] font-light leading-relaxed mb-6">
                    {skill.description}
                  </p>

                  {/* Animated Progress Bar */}
                  <div className="relative w-full h-2 rounded-full bg-white/[0.08] overflow-hidden mb-6">
                    <div
                      className="absolute top-0 left-0 bottom-0 rounded-full bg-gradient-to-r from-[#FF1744] via-[#D500F9] to-[#FF1744] shadow-[0_0_15px_rgba(255,23,68,0.5)] transition-all duration-1000 ease-out"
                      style={{
                        width: animated ? `${skill.percentage}%` : '0%',
                        transitionDelay: `${idx * 100}ms`
                      }}
                    ></div>
                  </div>

                  {/* Competencies Badges */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.08]">
                    {skill.competencies.map((comp, cIdx) => (
                      <span
                        key={cIdx}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.03] text-[#F5F5F5] border border-white/[0.08] hover:border-[#FF1744]/40 hover:bg-[#25070F]/40 transition-colors font-light flex items-center gap-1.5"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#FF1744]"></span>
                        {comp}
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
