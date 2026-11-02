import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Phone, 
  Check, 
  Copy, 
  Sparkles,
  ArrowUpRight,
  AlertCircle
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { WhatsAppIcon } from './FloatingWhatsApp';

// Custom Crisp Brand SVGs
const LinkedInIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46V10.9M7.86 6.81a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26Z" />
  </svg>
);

const InstagramIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export default function Contact() {
  const { contact, personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Content Strategy',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Please provide your name';
    }
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please enter a message';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate sleek API dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        projectType: 'Content Strategy',
        message: '',
      });
    }, 1200);
  };

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-32 relative overflow-hidden bg-[#080808] scroll-mt-20">
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-1/3 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#FF1744]/12 rounded-full blur-[140px] sm:blur-[180px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#D500F9]/10 rounded-full blur-[140px] sm:blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#25070F] border border-[#FF1744]/30 text-xs font-semibold uppercase tracking-wider text-[#FF1744] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF1744]"></span>
            07 // Contact
          </div>
          <h2 className="font-display font-bold fluid-heading-section tracking-tight text-white max-w-3xl leading-tight">
            Let's Turn Creative Ideas Into{' '}
            <span className="bg-gradient-to-r from-[#FF1744] to-[#D500F9] bg-clip-text text-transparent">
              Digital Impact
            </span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm lg:text-base text-[#A3A3A3] max-w-2xl font-light leading-relaxed">
            Have a content team to lead, a multi-platform campaign to architect, or a creative project requiring high-standard execution? Reach out below.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Placeholders & Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#25070F]/50 via-[#120509]/75 to-[#080808] border border-[#FF1744]/25 shadow-[0_20px_45px_rgba(0,0,0,0.8)] backdrop-blur-xl">
              <h3 className="font-display font-bold text-xl text-white mb-2">
                Direct Channels & Placeholders
              </h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] font-light mb-6">
                Connect via professional channels. Placeholders can be updated anytime in the configuration file.
              </p>

              {/* Email Card */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] mb-3 hover:border-[#FF1744]/40 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-semibold text-[#FF1744] uppercase tracking-wider flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" /> Email Placeholder
                  </span>
                  <button
                    onClick={() => copyToClipboard(contact.email, 'email')}
                    className="text-xs text-[#A3A3A3] hover:text-white flex items-center gap-1 transition-colors"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 font-medium">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="text-sm font-medium text-white break-all">
                  {contact.email}
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-emerald-500/20 mb-6 hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp Direct
                  </span>
                  <button
                    onClick={() => copyToClipboard(contact.whatsapp, 'whatsapp')}
                    className="text-xs text-[#A3A3A3] hover:text-white flex items-center gap-1 transition-colors"
                  >
                    {copiedField === 'whatsapp' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 font-medium">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="text-sm font-medium text-white mb-3">
                  {contact.whatsapp}
                </div>
                <a
                  href={contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-semibold text-xs tracking-wide shadow-[0_0_15px_rgba(37,211,102,0.3)] hover:shadow-[0_0_25px_rgba(37,211,102,0.5)] transition-all flex items-center justify-center gap-2 group"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Social Media Link Placeholders */}
              <div className="space-y-2.5">
                <div className="text-[11px] font-semibold text-[#737373] uppercase tracking-wider mb-2">
                  Social Network Profiles
                </div>

                {/* LinkedIn */}
                <a
                  href={contact.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#FF1744]/40 hover:bg-[#25070F]/40 transition-all text-xs sm:text-sm text-[#F5F5F5] group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#25070F] border border-[#FF1744]/30 flex items-center justify-center text-[#FF1744]">
                      <LinkedInIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">LinkedIn</div>
                      <div className="text-[11px] text-[#A3A3A3]">{contact.socials.linkedin.username}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A3A3A3] group-hover:text-white transition-colors" />
                </a>

                {/* Instagram */}
                <a
                  href={contact.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#D500F9]/40 hover:bg-[#25070F]/40 transition-all text-xs sm:text-sm text-[#F5F5F5] group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#25070F] border border-[#D500F9]/30 flex items-center justify-center text-[#D500F9]">
                      <InstagramIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Instagram</div>
                      <div className="text-[11px] text-[#A3A3A3]">{contact.socials.instagram.username}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A3A3A3] group-hover:text-white transition-colors" />
                </a>

                {/* Facebook */}
                <a
                  href={contact.socials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#FF1744]/40 hover:bg-[#25070F]/40 transition-all text-xs sm:text-sm text-[#F5F5F5] group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#25070F] border border-[#FF1744]/30 flex items-center justify-center text-[#FF1744]">
                      <FacebookIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Facebook</div>
                      <div className="text-[11px] text-[#A3A3A3]">{contact.socials.facebook.username}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A3A3A3] group-hover:text-white transition-colors" />
                </a>
              </div>

              {/* Status Note */}
              <div className="mt-8 pt-6 border-t border-white/[0.08] flex items-center gap-2.5 text-xs text-[#A3A3A3]">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{personal.status}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Professional Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#25070F]/50 via-[#120509]/75 to-[#080808] border border-[#FF1744]/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative backdrop-blur-xl">
              
              <h3 className="font-display font-bold text-2xl text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-[#A3A3A3] font-light mb-8">
                Fill in your project requirements and I will respond promptly with strategic feedback.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#25070F]/60 border border-emerald-500/40 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                    <Check className="w-7 h-7" />
                  </div>
                  <h4 className="font-display font-bold text-xl text-white">
                    Message Dispatched Successfully
                  </h4>
                  <p className="text-xs sm:text-sm text-[#A3A3A3] font-light max-w-md mx-auto">
                    Thank you for reaching out. I review all inquiries with priority and will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Name Input */}
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] mb-2">
                      Your Name <span className="text-[#FF1744]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-[#555] focus:outline-none transition-colors ${
                        errors.name ? 'border-[#FF1744] focus:border-[#FF1744]' : 'border-white/[0.1] focus:border-[#D500F9]'
                      }`}
                    />
                    {errors.name && (
                      <div className="flex items-center gap-1.5 text-xs text-[#FF1744] mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] mb-2">
                      Email Address <span className="text-[#FF1744]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-[#555] focus:outline-none transition-colors ${
                        errors.email ? 'border-[#FF1744] focus:border-[#FF1744]' : 'border-white/[0.1] focus:border-[#D500F9]'
                      }`}
                    />
                    {errors.email && (
                      <div className="flex items-center gap-1.5 text-xs text-[#FF1744] mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </div>
                    )}
                  </div>

                  {/* Inquiry Topic / Category */}
                  <div>
                    <label htmlFor="contact-project-type" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] mb-2">
                      Inquiry Focus
                    </label>
                    <select
                      id="contact-project-type"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#15060b] border border-white/[0.1] text-sm text-white focus:outline-none focus:border-[#D500F9] transition-colors cursor-pointer"
                    >
                      <option value="Content Strategy">Content Strategy & Architecture</option>
                      <option value="Team Leadership">Creative Team Leadership / Management</option>
                      <option value="Creative Direction">Creative Direction & Visual Identity</option>
                      <option value="Video Content Planning">Video Planning & Retention Architecture</option>
                      <option value="Campaign Orchestration">Multi-Platform Campaign Orchestration</option>
                      <option value="General Consultation">General Strategic Inquiry</option>
                    </select>
                  </div>

                  {/* Message Input */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] mb-2">
                      Message <span className="text-[#FF1744]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Describe your current content goals, team structure, or creative objectives..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-sm text-white placeholder-[#555] focus:outline-none transition-colors resize-none ${
                        errors.message ? 'border-[#FF1744] focus:border-[#FF1744]' : 'border-white/[0.1] focus:border-[#D500F9]'
                      }`}
                    ></textarea>
                    {errors.message && (
                      <div className="flex items-center gap-1.5 text-xs text-[#FF1744] mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.message}</span>
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#FF1744] to-[#D500F9] text-white font-semibold text-sm tracking-wide shadow-[0_0_25px_rgba(255,23,68,0.4)] hover:shadow-[0_0_40px_rgba(213,0,249,0.55)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Dispatching Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
