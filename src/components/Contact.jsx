import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  Copy, 
  Check, 
  MapPin, 
  Building2, 
  Package, 
  BookOpen,
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, HashnodeIcon } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [copied, setCopied] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Simulate sending message
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 6000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#f6faf9] border-t border-[#094340]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e534f]/10 border border-[#0e534f]/20 text-[#094340] text-xs font-semibold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" /> Get in Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Let's Build Something <span className="glow-gradient-text">Exceptional Together</span>
          </h2>
          <p className="text-base text-slate-600">
            Whether you want to discuss mobile app architecture, offline-first sync solutions, backend scalability, or collaboration opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Left Column: Direct Info & Social Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-card rounded-2xl p-6 sm:p-7 space-y-6">
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                Contact Information
              </h3>

              {/* Email Card with Copy Button */}
              <div className="p-4 rounded-xl bg-[#f4f9f8] border border-[#094340]/12 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-lg primary-gradient-bg flex items-center justify-center text-white shrink-0 shadow-sm shadow-[#094340]/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs text-slate-500 font-medium">Direct Email</p>
                    <a 
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm font-semibold text-slate-900 hover:text-[#0e534f] transition-colors truncate block"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-white hover:bg-[#0e534f]/10 text-[#094340] border border-[#094340]/15 transition-colors shrink-0"
                  title="Copy email"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Location & Current Workplace */}
              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0e534f]/10 border border-[#0e534f]/15 flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4 text-[#0e534f]" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Current Workplace</span>
                    <span className="font-semibold text-slate-900">{personalInfo.role} @ {personalInfo.company}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0e534f]/10 border border-[#0e534f]/15 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#0e534f]" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Based in</span>
                    <span className="font-semibold text-slate-900">{personalInfo.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0e534f]/10 border border-[#0e534f]/15 flex items-center justify-center shrink-0">
                    <Package className="w-4 h-4 text-[#0e534f]" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Pub.dev Publisher</span>
                    <a 
                      href={personalInfo.publisherUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="font-semibold text-[#0e534f] hover:underline"
                    >
                      {personalInfo.publisher}
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Link Buttons */}
              <div className="pt-4 border-t border-[#094340]/10">
                <p className="text-xs uppercase font-semibold text-slate-500 tracking-wider mb-3">
                  Developer Profiles & Blogs
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-[#f4f9f8] border border-[#094340]/12 hover:border-[#0e534f] text-xs font-semibold text-slate-700 hover:text-[#094340] transition-all hover:bg-[#e8f3f1]"
                  >
                    <GithubIcon className="w-4 h-4 text-[#0e534f]" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={personalInfo.socials.pubDev}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-[#f4f9f8] border border-[#094340]/12 hover:border-[#0e534f] text-xs font-semibold text-slate-700 hover:text-[#094340] transition-all hover:bg-[#e8f3f1]"
                  >
                    <Package className="w-4 h-4 text-[#0e534f]" />
                    <span>Pub.dev</span>
                  </a>

                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-[#f4f9f8] border border-[#094340]/12 hover:border-[#0e534f] text-xs font-semibold text-slate-700 hover:text-[#094340] transition-all hover:bg-[#e8f3f1]"
                  >
                    <LinkedinIcon className="w-4 h-4 text-[#0e534f]" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={personalInfo.socials.hashnode}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-[#f4f9f8] border border-[#094340]/12 hover:border-[#0e534f] text-xs font-semibold text-slate-700 hover:text-[#094340] transition-all hover:bg-[#e8f3f1]"
                  >
                    <BookOpen className="w-4 h-4 text-[#0e534f]" />
                    <span>Hashnode</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-2">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-6">
                Have a project inquiry, package feedback, or job opportunity? Drop a note below.
              </p>

              {isSubmitted ? (
                <div className="p-6 rounded-2xl bg-[#0e534f]/8 border border-[#0e534f]/25 text-center space-y-3 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full primary-gradient-bg text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">Thank you!</h4>
                  <p className="text-sm text-slate-600">
                    Your message has been received. Robiul Suny will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Alex Rahman"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8fbfa] border border-[#094340]/15 focus:border-[#0e534f] focus:ring-2 focus:ring-[#0e534f]/15 text-sm text-slate-900 placeholder-slate-400 transition-colors outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="alex@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#f8fbfa] border border-[#094340]/15 focus:border-[#0e534f] focus:ring-2 focus:ring-[#0e534f]/15 text-sm text-slate-900 placeholder-slate-400 transition-colors outline-hidden"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Flutter Mobile Architecture Consultation"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f8fbfa] border border-[#094340]/15 focus:border-[#0e534f] focus:ring-2 focus:ring-[#0e534f]/15 text-sm text-slate-900 placeholder-slate-400 transition-colors outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Hi Robiul, I would like to discuss..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f8fbfa] border border-[#094340]/15 focus:border-[#0e534f] focus:ring-2 focus:ring-[#0e534f]/15 text-sm text-slate-900 placeholder-slate-400 transition-colors outline-hidden resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="btn-sunset w-full py-3 px-6 rounded-xl text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSending ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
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
