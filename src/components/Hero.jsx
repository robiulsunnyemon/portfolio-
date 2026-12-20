import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Sparkles, 
  Terminal, 
  Download, 
  ArrowRight, 
  Copy, 
  Check, 
  Package, 
  Cpu,
  Layers,
  Cloud
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white">
      {/* Subtle Light Teal Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[420px] bg-gradient-to-tr from-[#094340]/10 via-[#0e534f]/8 to-[#115c58]/6 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-[#115c58]/8 rounded-full blur-2xl pointer-events-none"></div>

      {/* Very subtle light grid in Hero background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(9,67,64,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(9,67,64,0.04)_1px,transparent_1px)] bg-[size:46px_46px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_60%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Introductions & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status & Company Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#f4f9f8] border border-[#094340]/15 shadow-xs">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
              </span>
              <span className="text-xs font-medium text-slate-700">
                Software Engineer at <span className="text-[#094340] font-bold">{personalInfo.company}</span>
              </span>
              <span className="text-[#094340]/25">|</span>
              <span className="text-xs text-[#0e534f] font-semibold flex items-center gap-1">
                <Package className="w-3 h-3" /> 3 Pub.dev Packages
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                  Hi, I'm <span className="glow-gradient-text">{personalInfo.name}</span>
                </h1>
              </div>
              <p className="text-xl sm:text-2xl font-bn text-[#0e534f] font-semibold">
                {personalInfo.nameBn} <span className="text-slate-500 text-base font-sans font-normal ml-2">/ Software Craftsman & Package Author</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
              Specializing in high-performance <span className="text-[#094340] font-semibold">Flutter</span> cross-platform mobile apps and resilient cloud backends in <span className="text-[#094340] font-semibold">Python FastAPI</span>, <span className="text-[#094340] font-semibold">Java Spring Boot</span>, <span className="text-[#094340] font-semibold">Golang</span>, and <span className="text-[#094340] font-semibold">AWS</span>. Creator of open-source offline-first sync engines and Dart utilities with 100% pub.dev score.
            </p>

            {/* Core Tech Stack Chips */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider text-[#0e534f] font-bold mb-3 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#0e534f]" /> Core Specialization
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Flutter & Dart",
                  "Python FastAPI",
                  "Java Spring Boot",
                  "Golang",
                  "AWS Cloud",
                  "Offline-First Sync",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-semibold border border-[#0e534f]/20 bg-[#0e534f]/8 text-[#094340] shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Call to Actions */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href="#packages"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl btn-sunset text-white font-semibold text-sm transition-all"
              >
                <Package className="w-4 h-4" />
                Explore Packages
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#094340]/20 hover:border-[#0e534f] text-[#094340] hover:bg-[#f4f9f8] font-semibold text-sm transition-all shadow-2xs"
              >
                View Projects
              </a>

              {/* Copy Email Button */}
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#f4f9f8] border border-[#094340]/15 text-slate-700 hover:text-[#094340] font-mono text-xs transition-colors hover:border-[#0e534f]/40"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#0e534f]" />
                    <span>{personalInfo.email}</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Right Column: Interactive Code Terminal showcasing the exact Deep Teal Gradient + Grid */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Outer Soft Primary Glow */}
              <div className="absolute -inset-1.5 primary-gradient-bg rounded-2xl blur-xl opacity-20"></div>
              
              <div className="relative rounded-2xl overflow-hidden teal-grid-surface border border-[#094340]/25 shadow-2xl shadow-[#094340]/20">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#062d2b]/80 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-400/90"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-300/90"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-400/90"></span>
                    <span className="ml-2 text-xs font-mono text-teal-100/80">robiulsuny.dart</span>
                  </div>
                  <div className="text-[11px] font-mono text-teal-100 flex items-center gap-1.5 bg-white/10 px-2 py-0.5 rounded border border-white/15">
                    <Terminal className="w-3 h-3" /> publisher: robiulsuny.com
                  </div>
                </div>

                {/* Terminal Code Content */}
                <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed space-y-2 text-left text-white">
                  <div className="text-teal-200/80">
                    <span className="text-teal-300 font-semibold">class</span> <span className="text-amber-300">SoftwareEngineer</span> {'{'}
                  </div>

                  <div className="pl-4 space-y-1">
                    <div>
                      <span className="text-teal-200/75">final String</span> name = <span className="text-emerald-300">"Robiul Suny"</span>;
                    </div>
                    <div>
                      <span className="text-teal-200/75">final String</span> currentRole = <span className="text-emerald-300">"makTech"</span>;
                    </div>
                    
                    <div className="pt-1">
                      <span className="text-teal-200/75">final List&lt;String&gt;</span> techStack = [
                      <div className="pl-4 text-teal-200">
                        "Flutter / Dart", "Python FastAPI",<br />
                        "Java Spring Boot", "Golang", "AWS"
                      </div>
                      ];
                    </div>

                    <div className="pt-1">
                      <span className="text-teal-200/75">final List&lt;PubPackage&gt;</span> openSource = [
                      <div className="pl-4 text-amber-300">
                        "bd_locations", "sync_pilot", "bclean"
                      </div>
                      ];
                    </div>

                    <div className="pt-2 text-teal-200/80">
                      <span className="text-teal-300 font-semibold">bool</span> isReadyToCollaborate() {'=>'} <span className="text-emerald-300">true</span>;
                    </div>
                  </div>

                  <div className="text-teal-200/80">{'}'}</div>

                  {/* Terminal Command Prompt Run */}
                  <div className="mt-4 pt-3 border-t border-white/12 text-xs">
                    <div className="flex items-center gap-2 text-teal-200/80">
                      <span className="text-emerald-300 font-bold">$</span>
                      <span className="text-white">flutter pub add sync_pilot</span>
                    </div>
                    <div className="text-teal-100/80 text-[11px] mt-1 pl-4 flex items-center gap-1.5">
                      <span className="text-emerald-300">✔</span> Package 'sync_pilot' added (160/160 pub points)
                    </div>
                  </div>
                </div>

                {/* Bottom Pub Publisher Banner */}
                <div className="px-4 py-2.5 bg-[#062d2b]/80 border-t border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-teal-100/80">
                    <span className="text-emerald-300 font-bold">160/160</span>
                    <span>Pub Score on all packages</span>
                  </div>
                  <a
                    href={personalInfo.publisherUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-teal-200 hover:text-white font-medium flex items-center gap-1"
                  >
                    View pub.dev <ArrowRight className="w-3 h-3" />
                  </a>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
