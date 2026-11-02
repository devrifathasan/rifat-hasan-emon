import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // ONLY 6 Navigation Items as specified
  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Leadership', href: '#leadership' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Active section detection with balanced offset
      const sectionIds = ['hero', 'about', 'experience', 'leadership', 'skills', 'projects', 'contact'];
      for (const sectionId of sectionIds) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-2.5 sm:py-3.5 lg:py-4 px-3 sm:px-6 lg:px-8 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-500 border ${
          isScrolled
            ? 'bg-[#0e0509]/92 border-white/[0.09] shadow-[0_12px_36px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'bg-[#0a0407]/80 border-white/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-lg'
        } px-3.5 sm:px-6 py-2 sm:py-2.5 lg:py-3`}
      >
        <div className="flex items-center justify-between gap-3">
          
          {/* Left Side: Compact Executive Branding */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer text-left min-w-0"
          >
            {/* Minimal Monogram Logo with Red Indicator */}
            <div className="relative shrink-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#25070F] to-[#110307] border border-white/[0.12] group-hover:border-[#FF1744]/40 flex items-center justify-center font-display font-bold text-xs sm:text-sm text-white shadow-sm transition-colors">
                <span className="tracking-tight">RH</span>
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#FF1744] ring-2 ring-[#0c0508] shadow-[0_0_6px_rgba(255,23,68,0.8)]"></span>
            </div>

            {/* Name & Executive Title with responsive truncation safety */}
            <div className="flex flex-col min-w-0">
              <span className="font-display font-bold text-xs sm:text-sm tracking-tight text-white group-hover:text-[#F5F5F5] transition-colors leading-tight truncate">
                Rifat Hasan Emon
              </span>
              <div className="flex items-center gap-1 text-[8.5px] sm:text-[9.5px] font-semibold tracking-wider text-[#A3A3A3] uppercase mt-0.5 truncate">
                <span className="truncate">CREATIVE CONTENT TEAM LEAD</span>
                <span className="text-[#FF1744] shrink-0">•</span>
                <span className="text-white font-medium shrink-0">PROGOZONE</span>
              </div>
            </div>
          </a>

          {/* Center: Desktop Navigation Menu (Only 6 Items) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 shrink-0">
            {navLinks.map((link) => {
              const targetId = link.href.replace('#', '');
              const isActive = activeSection === targetId;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-1.5 xl:px-3.5 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-white bg-[#25070F]/80 border border-[#FF1744]/30 shadow-[0_0_12px_rgba(255,23,68,0.15)] font-semibold'
                      : 'text-[#A3A3A3] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {isActive && <span className="w-1 h-1 rounded-full bg-[#FF1744]"></span>}
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Side: CTA Button and Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop & Tablet CTA: LET'S CONNECT ↗ */}
            <div className="hidden sm:flex items-center">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase text-white border border-[#FF1744]/40 hover:border-[#FF1744] bg-[#25070F]/30 hover:bg-[#FF1744]/10 transition-all duration-300 flex items-center gap-1.5 shadow-sm hover:shadow-[0_0_15px_rgba(255,23,68,0.25)] group"
              >
                <span>LET'S CONNECT</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF1744] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Mobile / Tablet Hamburger Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white hover:bg-white/[0.08] focus:outline-none transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FF1744]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Slide-Down Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-white/[0.08] animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-1 pb-2">
              {navLinks.map((link) => {
                const targetId = link.href.replace('#', '');
                const isActive = activeSection === targetId;

                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#25070F] text-white border border-[#FF1744]/40 font-semibold'
                        : 'text-[#A3A3A3] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744]"></span>}
                  </a>
                );
              })}

              <div className="pt-2 mt-1 sm:hidden">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase text-white border border-[#FF1744]/50 bg-[#25070F]/60 flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(255,23,68,0.2)]"
                >
                  <span>LET'S CONNECT</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FF1744]" />
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
