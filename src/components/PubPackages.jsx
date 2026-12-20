import React, { useState } from 'react';
import { pubPackages, personalInfo } from '../data/portfolioData';
import { 
  Package, 
  ThumbsUp, 
  Award, 
  Download, 
  ExternalLink, 
  Copy, 
  Check, 
  Terminal, 
  Layers, 
  CheckCircle2, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export default function PubPackages() {
  const [copiedId, setCopiedId] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <section id="packages" className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e534f]/10 border border-[#0e534f]/20 text-[#094340] text-xs font-semibold uppercase tracking-wider">
              <Package className="w-3.5 h-3.5" />
              Verified Pub.dev Publisher
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Open-Source <span className="glow-gradient-text">Flutter & Dart</span> Packages
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Contributions to the Dart and Flutter ecosystem published under verified publisher{' '}
              <a 
                href={personalInfo.publisherUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="text-[#0e534f] font-semibold hover:underline font-mono"
              >
                {personalInfo.publisher}
              </a>
              . Engineered with 100% pub points, offline-first capabilities, and developer ergonomics.
            </p>
          </div>

          <a
            href={personalInfo.publisherUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f4f9f8] border border-[#094340]/18 hover:border-[#0e534f] text-[#094340] text-sm font-semibold transition-all hover:bg-[#e8f3f1] self-start md:self-auto"
          >
            <span>Visit Publisher on pub.dev</span>
            <ExternalLink className="w-4 h-4 text-[#0e534f]" />
          </a>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pubPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative group"
            >
              {/* Top Meta */}
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0e534f] transition-colors font-mono">
                        {pkg.name}
                      </h3>
                      <span className="text-xs px-2 py-0.5 rounded-md bg-[#0e534f]/10 text-[#094340] font-mono font-semibold border border-[#0e534f]/20">
                        {pkg.version}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">
                      License: {pkg.license}
                    </span>
                  </div>

                  <a
                    href={pkg.pubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-[#f4f9f8] text-slate-600 hover:text-[#094340] hover:bg-[#0e534f]/10 border border-[#094340]/12 transition-colors"
                    title={`View ${pkg.name} on pub.dev`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                {/* Score & Metric Badges */}
                <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-[#f6faf9] border border-[#094340]/10 text-center mb-5">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <ThumbsUp className="w-3 h-3 text-[#0e534f]" /> Likes
                    </div>
                    <span className="text-sm font-bold text-slate-900 mt-0.5">{pkg.likes}</span>
                  </div>
                  <div className="flex flex-col items-center border-x border-[#094340]/12">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Award className="w-3 h-3 text-amber-600" /> Pub Points
                    </div>
                    <span className="text-sm font-bold text-[#094340] mt-0.5">{pkg.pubPoints} / 160</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Download className="w-3 h-3 text-emerald-600" /> Downloads
                    </div>
                    <span className="text-sm font-bold text-slate-900 mt-0.5">{pkg.downloads}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[13.5px] sm:text-sm text-slate-600 leading-relaxed mb-5 min-h-[4rem] font-normal">
                  {pkg.description}
                </p>

                {/* Key Highlights */}
                <div className="space-y-2.5 mb-6">
                  <p className="text-xs uppercase font-bold text-[#0e534f] tracking-wider">
                    Key Capabilities:
                  </p>
                  {pkg.highlights.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-[12.5px] sm:text-xs text-slate-700 leading-relaxed font-normal">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0e534f] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {pkg.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f4f9f8] text-[#094340] border border-[#094340]/12"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom CLI Snippet & CTA */}
              <div className="space-y-3 pt-4 border-t border-[#094340]/10">
                {/* Copy Command */}
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#f4f9f8] border border-[#094340]/15 font-mono text-xs text-[#094340]">
                  <div className="flex items-center gap-2 overflow-hidden truncate">
                    <Terminal className="w-3.5 h-3.5 text-[#0e534f] shrink-0" />
                    <span className="truncate">{pkg.installCmd}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(pkg.installCmd, pkg.id)}
                    className="ml-2 p-1.5 rounded-lg bg-white hover:bg-[#0e534f]/10 text-[#094340] border border-[#094340]/15 shrink-0 transition-colors"
                    title="Copy command"
                  >
                    {copiedId === pkg.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <a
                  href={pkg.pubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-sunset w-full py-2.5 px-4 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                >
                  <span>Explore on pub.dev</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Verification banner note - showcasing exact primary deep teal gradient + grid */}
        <div className="mt-12 p-5 rounded-2xl teal-grid-surface border border-[#094340]/20 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-[#094340]/15">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/12 border border-white/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-300" />
            </div>
            <p className="text-xs sm:text-sm text-teal-50 text-left">
              All packages follow rigorous null-safety guidelines, automated GitHub actions test matrices across Android, iOS, Web & Desktop platforms.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-emerald-200 bg-white/10 px-3 py-1 rounded-full border border-white/15 shrink-0">
            100% Static Analysis Clean
          </span>
        </div>

      </div>
    </section>
  );
}
