import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  X, 
  CheckCircle,
  MessageCircle,
  ExternalLink
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const { projects, projectCategories, contact } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedProject]);

  // Filter projects by category
  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.categorySlug === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-[#080808] scroll-mt-20">
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-0 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#FF1744]/10 rounded-full blur-[140px] sm:blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#D500F9]/10 rounded-full blur-[140px] sm:blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25070F] border border-[#FF1744]/30 text-xs font-semibold uppercase tracking-wider text-[#FF1744] mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744]"></span>
              05 // My Projects
            </div>
            <h2 className="font-display font-bold fluid-heading-section tracking-tight text-white leading-tight">
              Selected Showcase &{' '}
              <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
                Creative Direction
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm lg:text-base text-[#A3A3A3] max-w-md font-light leading-relaxed">
            Curated initiatives highlighting storytelling architecture, thumbnail design, video planning, and multi-channel campaign leadership.
          </p>
        </div>

        {/* Category Filters Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 sm:mb-10 no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          {projectCategories.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FF1744] to-[#D500F9] text-white shadow-[0_0_20px_rgba(255,23,68,0.35)] scale-105'
                    : 'bg-[#25070F]/40 text-[#A3A3A3] hover:text-white hover:bg-[#25070F]/80 border border-white/[0.06]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => {
            return (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#25070F]/40 to-[#0e0407]/80 border border-[#FF1744]/20 hover:border-[#D500F9]/50 transition-all duration-300 hover:-translate-y-1.5 shadow-[0_15px_35px_rgba(0,0,0,0.7)] cursor-pointer flex flex-col backdrop-blur-md"
              >
                {/* Image Showcase Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#150409]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80";
                    }}
                  />
                  
                  {/* Category Pill Over Image */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#080808]/80 backdrop-blur-md text-[#F5F5F5] border border-white/10 shadow-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Quick Expand Icon Over Image */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#080808]/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-md">
                    <ArrowUpRight className="w-4 h-4 text-[#FF1744]" />
                  </div>

                  {/* Bottom Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-60"></div>
                </div>

                {/* Content Details */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Role Tag */}
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FF1744] mb-2">
                      Role: {project.role}
                    </div>

                    {/* Project Title */}
                    <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-[#F5F5F5] transition-colors leading-snug">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#A3A3A3] font-light leading-relaxed mb-6 line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Tags & Action Link */}
                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5 max-w-[75%]">
                      {project.tags.slice(0, 2).map((t, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-[#A3A3A3] font-light"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>

                    <span className="text-xs font-semibold text-[#FF1744] group-hover:text-[#D500F9] flex items-center gap-1 transition-colors">
                      Details
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Modern Project Detail Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 xs:p-4 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200 cursor-pointer"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#0c0508] border border-[#FF1744]/40 shadow-[0_25px_60px_rgba(0,0,0,0.95),0_0_50px_rgba(255,23,68,0.25)] p-4 xs:p-6 sm:p-10 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/[0.05] border border-white/[0.1] text-white hover:bg-white/[0.1] flex items-center justify-center transition-colors focus:outline-none z-10"
              aria-label="Close Preview"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Modal Image Header */}
            <div className="relative aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden mb-6 sm:mb-8 border border-white/[0.08]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0508] via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4">
                <span className="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-[#FF1744] text-white shadow-lg">
                  {selectedProject.category}
                </span>
              </div>
            </div>

            {/* Modal Header Titles */}
            <div className="mb-5 sm:mb-6">
              <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#FF1744] mb-1">
                Leadership & Scope: {selectedProject.role}
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl lg:text-3xl text-white tracking-tight">
                {selectedProject.title}
              </h3>
            </div>

            {/* Overview */}
            <p className="text-xs sm:text-sm lg:text-base text-[#F5F5F5] font-light leading-relaxed mb-6 sm:mb-8">
              {selectedProject.description}
            </p>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.07]">
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#FF1744] font-semibold mb-2">
                  The Creative Challenge
                </div>
                <p className="text-xs sm:text-sm text-[#A3A3A3] font-light leading-relaxed">
                  {selectedProject.challenge}
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#25070F]/40 border border-[#FF1744]/25">
                <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#D500F9] font-semibold mb-2">
                  Strategic Execution
                </div>
                <p className="text-xs sm:text-sm text-[#F5F5F5] font-light leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            {/* Deliverables List */}
            <div className="mb-6 sm:mb-8">
              <div className="text-[11px] sm:text-xs uppercase tracking-wider text-[#737373] font-semibold mb-3">
                Key Project Deliverables
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                {selectedProject.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 sm:gap-2.5 text-xs sm:text-sm text-[#F5F5F5]">
                    <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF1744] shrink-0" />
                    <span className="leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags Container */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 rounded-lg bg-white/[0.04] text-[#A3A3A3] border border-white/[0.08]"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-white text-xs font-semibold tracking-wide transition-colors"
              >
                Close Preview
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
