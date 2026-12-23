import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import TextLogo from './TextLogo';
import { 
  Code2, 
  Menu, 
  X, 
  ExternalLink, 
  Sparkles, 
  Terminal, 
  Package, 
  Lock 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Navbar({ onOpenAdmin, onNavigateHome }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Packages', href: '#packages', badge: '3' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Blogs', href: '#blogs' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md border-b border-[#094340]/12 shadow-sm shadow-[#094340]/5 py-3.5' 
          : 'bg-white/70 backdrop-blur-xs py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Brand */}
          <a
            href="/#"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome('');
              }
            }}
            className="flex items-center"
          >
            <TextLogo />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#f4f9f8]/90 border border-[#094340]/12 rounded-full px-4 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={`/${link.href}`}
                onClick={(e) => {
                  if (onNavigateHome) {
                    e.preventDefault();
                    onNavigateHome(link.href);
                  }
                }}
                className="relative px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-[#094340] transition-colors rounded-full hover:bg-[#0e534f]/10 flex items-center gap-1.5"
              >
                {link.label}
                {link.badge && (
                  <span className="text-[10px] px-1.5 py-0.2 primary-gradient-bg text-white font-bold rounded-full">
                    {link.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          {/* Right Action Icons & CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg text-slate-600 hover:text-[#094340] hover:bg-[#0e534f]/10 border border-transparent hover:border-[#0e534f]/20 transition-all"
              title="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.socials.pubDev}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg text-slate-600 hover:text-[#094340] hover:bg-[#0e534f]/10 border border-transparent hover:border-[#0e534f]/20 transition-all"
              title="Pub.dev Verified Publisher"
            >
              <Package className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg text-slate-600 hover:text-[#094340] hover:bg-[#0e534f]/10 border border-transparent hover:border-[#0e534f]/20 transition-all"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>

            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-lg text-slate-600 hover:text-[#094340] hover:bg-[#0e534f]/10 border border-transparent hover:border-[#0e534f]/20 transition-all flex items-center gap-1.5 text-xs font-mono"
              title="Open GitHub Git-CMS Dashboard"
            >
              <Lock className="w-4 h-4 text-[#0e534f]" />
              <span className="hidden xl:inline">CMS</span>
            </button>

            <a
              href="#contact"
              className="ml-1 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white btn-sunset rounded-xl transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#094340] hover:bg-[#0e534f]/10 border border-[#094340]/15"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-[#094340]/15 px-4 pt-3 pb-6 mt-3 space-y-3 shadow-lg animate-in fade-in duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:text-[#094340] hover:bg-[#0e534f]/10"
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-xs px-2 py-0.5 bg-[#0e534f]/10 text-[#094340] rounded-full font-mono font-semibold">
                    {link.badge} packages
                  </span>
                )}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#094340]/12 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg text-slate-600 hover:text-[#094340] bg-[#f4f9f8] border border-[#094340]/12"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.socials.pubDev}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg text-slate-600 hover:text-[#094340] bg-[#f4f9f8] border border-[#094340]/12"
              >
                <Package className="w-5 h-5" />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg text-slate-600 hover:text-[#094340] bg-[#f4f9f8] border border-[#094340]/12"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="p-2 rounded-lg text-[#094340] hover:bg-[#0e534f]/15 bg-[#0e534f]/10 border border-[#0e534f]/25 text-xs font-mono"
                title="Admin CMS"
              >
                <Lock className="w-4 h-4" />
              </button>
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white btn-sunset rounded-lg shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
