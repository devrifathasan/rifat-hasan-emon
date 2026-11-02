import React from 'react';
import { ArrowUp, Sparkles, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal, contact } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Leadership', href: '#leadership' },
    { label: 'Skills', href: '#skills' },
    { label: 'Workflow', href: '#workflow' },
    { label: 'Projects', href: '#projects' },
    { label: 'Team Ops', href: '#team-leadership' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-[#050305] border-t border-[#FF1744]/20 pt-12 sm:pt-16 pb-8 sm:pb-12 overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] sm:w-[700px] h-[200px] sm:h-[250px] bg-[#25070F]/40 rounded-full blur-[120px] sm:blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center pb-8 sm:pb-12 border-b border-white/[0.08]">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#25070F] to-[#0c0508] border border-[#FF1744]/40 flex items-center justify-center font-display font-bold text-white shadow-[0_0_15px_rgba(255,23,68,0.2)]">
                <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
                  RH
                </span>
              </div>
              <div>
                <span className="font-display font-bold text-xl text-white block">
                  {personal.name}
                </span>
                <span className="text-xs uppercase tracking-wider text-[#FF1744] font-medium">
                  {personal.title} • {personal.company}
                </span>
              </div>
            </div>

            <p className="font-cinematic text-sm sm:text-base italic text-[#F5F5F5] font-light max-w-md">
              "{personal.tagline}"
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-6 flex flex-wrap items-center justify-start md:justify-end gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs sm:text-sm text-[#A3A3A3] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-[#25070F] border border-[#FF1744]/40 hover:border-[#D500F9]/80 text-white hover:text-[#FF1744] transition-all shadow-[0_0_15px_rgba(255,23,68,0.2)] hover:scale-110 ml-2 cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Credits Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#737373] gap-4">
          <div>
            &copy; {new Date().getFullYear()} {personal.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 font-light">
            <span>Crafted with</span>
            <span className="text-[#FF1744]">&hearts;</span>
            <span>for creative leadership & digital impact</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
