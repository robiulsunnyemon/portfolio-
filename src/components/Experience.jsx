import React from 'react';
import { workExperience, personalInfo } from '../data/portfolioData';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Building2, 
  Award,
  ExternalLink
} from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#f6faf9] border-y border-[#094340]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e534f]/10 border border-[#0e534f]/20 text-[#094340] text-xs font-semibold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" /> Career & Contributions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Work <span className="glow-gradient-text">Experience & Journey</span>
          </h2>
          <p className="text-base text-slate-600">
            Professional track record engineering mission-critical mobile apps, backend systems, and open-source contributions.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:w-0.5 before:-ml-px before:bg-gradient-to-b before:from-[#094340] before:via-[#115c58]/60 before:to-transparent">
          {workExperience.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={idx} 
                className={`relative flex items-center justify-between md:justify-normal ${
                  isEven ? 'md:flex-row-reverse' : ''
                } group`}
              >
                {/* Center Timeline Icon Indicator */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full primary-gradient-bg border-2 border-white flex items-center justify-center z-10 shadow-md shadow-[#094340]/30 group-hover:scale-110 transition-transform">
                  <Briefcase className="w-4 h-4 text-white" />
                </div>

                {/* Content Card */}
                <div className="ml-12 sm:ml-0 w-full sm:w-[calc(50%-2rem)]">
                  <div className="glass-card rounded-2xl p-6 sm:p-7 text-left transition-all duration-300">
                    
                    {/* Period and Role */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#0e534f]/10 text-[#094340] border border-[#0e534f]/20">
                        {item.period}
                      </span>
                      {item.current && (
                        <span className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          Current Position
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 tracking-tight mt-1">
                      {item.role}
                    </h3>

                    <div className="flex items-center gap-2 text-sm text-slate-700 mt-1 font-medium">
                      <Building2 className="w-4 h-4 text-[#0e534f]" />
                      <span>{item.company}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {item.location}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 mt-3 leading-relaxed">
                      {item.summary}
                    </p>

                    {/* Bullet Points */}
                    <div className="space-y-2 mt-4 pt-3 border-t border-[#094340]/10">
                      {item.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0e534f] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>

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
