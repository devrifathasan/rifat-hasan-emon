import React from 'react';
import { Target, Workflow, Sparkles, TrendingUp, Quote, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personal } = portfolioData;

  const pillars = [
    {
      title: "Strategic Storytelling",
      desc: "Translating brand values into memorable visual narratives that emotionally connect with audiences and build sustained loyalty.",
      icon: Target,
      color: "from-[#FF1744] to-[#ff4081]",
    },
    {
      title: "Organized Workflows",
      desc: "Structuring transparent content pipelines from ideation to delivery, eliminating bottlenecks and empowering creators to thrive.",
      icon: Workflow,
      color: "from-[#D500F9] to-[#b388ff]",
    },
    {
      title: "Creative Leadership",
      desc: "Guiding graphic designers, video editors, and writers with clear creative direction, rigorous feedback loops, and constructive mentorship.",
      icon: Sparkles,
      color: "from-[#FF1744] to-[#D500F9]",
    },
    {
      title: "Digital Growth Focus",
      desc: "Analyzing retention analytics and platform mechanics to continuously refine content performance across all social channels.",
      icon: TrendingUp,
      color: "from-[#D500F9] to-[#FF1744]",
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-[#080808] scroll-mt-20">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#25070F]/40 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-[#FF1744]/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25070F] border border-[#FF1744]/30 text-xs font-semibold uppercase tracking-wider text-[#FF1744] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744]"></span>
            01 // About Me
          </div>
          <h2 className="font-display font-bold fluid-heading-section tracking-tight text-white max-w-3xl leading-tight">
            Bridging Visionary Creativity with{' '}
            <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
              Systematic Execution
            </span>
          </h2>
        </div>

        {/* Main Editorial Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-14 sm:mb-20">
          
          {/* Left Column: Official Introduction & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Primary Quote Box with Burgundy Glass */}
            <div className="p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#25070F]/60 via-[#130509]/80 to-[#080808] border border-[#FF1744]/25 shadow-[0_15px_40px_rgba(0,0,0,0.7)] relative backdrop-blur-xl">
              <Quote className="w-8 h-8 sm:w-10 sm:h-10 text-[#FF1744]/25 absolute top-5 right-5 sm:top-6 sm:right-6" />
              
              <div className="space-y-4 sm:space-y-5 text-sm sm:text-base lg:text-lg text-[#F5F5F5] leading-relaxed font-light relative z-10">
                <p className="border-l-2 border-[#FF1744] pl-3.5 sm:pl-4 font-normal text-white text-base sm:text-lg lg:text-xl">
                  "{personal.aboutBioParagraph1}"
                </p>
                <p className="border-l-2 border-[#D500F9] pl-3.5 sm:pl-4 text-[#A3A3A3]">
                  "{personal.aboutBioParagraph2}"
                </p>
              </div>

              {/* Author Attribution */}
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-display font-bold text-white text-base sm:text-lg">
                    {personal.name}
                  </div>
                  <div className="text-xs text-[#FF1744] font-medium tracking-wide">
                    {personal.title} at {personal.company}
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#737373]">Tagline</div>
                  <div className="text-xs sm:text-sm font-cinematic italic text-[#F5F5F5]">
                    "{personal.tagline}"
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Principles / Value Alignment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-[#FF1744]/30 transition-colors">
                <div className="text-xs uppercase tracking-wider text-[#A3A3A3] font-semibold mb-1">
                  Creative Philosophy
                </div>
                <p className="text-xs sm:text-sm text-[#737373] leading-relaxed">
                  Great creative work doesn't just look stunning; it resonates with an audience, solves problems, and creates measurable digital momentum.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-[#D500F9]/30 transition-colors">
                <div className="text-xs uppercase tracking-wider text-[#A3A3A3] font-semibold mb-1">
                  Leadership Style
                </div>
                <p className="text-xs sm:text-sm text-[#737373] leading-relaxed">
                  Supportive, clear, and detail-oriented. Empowering creators with structured briefs while holding high aesthetic and technical benchmarks.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Showcase Banner & Tagline Highlight */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Cinematic Banner Card */}
            <div className="relative rounded-3xl overflow-hidden border border-[#FF1744]/30 shadow-[0_20px_45px_rgba(0,0,0,0.85)] group">
              <div className="aspect-[16/10] overflow-hidden bg-[#150409]">
                <img
                  src={personal.bannerImage}
                  alt="Cinematic Creative Atmosphere"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/assets/cinematic-banner.jpg";
                  }}
                />
              </div>

              {/* Overlay with Tagline */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent p-6 sm:p-8 flex flex-col justify-end">
                <span className="text-[11px] uppercase tracking-widest text-[#FF1744] font-bold mb-2">
                  My Core Mission
                </span>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-tight">
                  "{personal.tagline}"
                </p>
              </div>
            </div>

            {/* Quick Feature Checklist */}
            <div className="p-6 rounded-2xl bg-[#25070F]/30 border border-[#FF1744]/20 backdrop-blur-md">
              <div className="space-y-3">
                {[
                  "End-to-end creative workflow design & sprint management",
                  "Video planning with retention-focused narrative architecture",
                  "Cross-format graphic design standards & style preservation",
                  "Performance-focused content iteration based on viewer feedback"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#FF1744] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#F5F5F5] font-light leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* 4 Pillars of Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#25070F]/40 to-[#0e0407]/70 border border-[#FF1744]/20 hover:border-[#D500F9]/50 transition-all duration-300 group hover:-translate-y-1 shadow-[0_10px_25px_rgba(0,0,0,0.6)] backdrop-blur-md"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.color} p-0.5 mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  <div className="w-full h-full bg-[#0c0508] rounded-[10px] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2 group-hover:text-[#F5F5F5]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A3A3A3] leading-relaxed font-light">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
