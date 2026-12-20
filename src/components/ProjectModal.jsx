import React from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  Smartphone, 
  Layers, 
  Package, 
  Server,
  Sparkles
} from 'lucide-react';
import { GithubIcon, PlayStoreIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#094340]/45 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose}></div>

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white border border-[#094340]/15 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col">
        
        {/* Modal Header Image */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-[#f4f9f8] shrink-0">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#094340]/75 via-[#094340]/20 to-transparent"></div>
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/90 hover:bg-white text-[#094340] border border-[#094340]/15 shadow-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category Badge on top of image */}
          <div className="absolute bottom-4 left-6 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 text-[#094340] border border-[#094340]/15 backdrop-blur-md">
              {project.categoryLabel}
            </span>
            {project.isPlayStore && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold primary-gradient-bg text-white border border-white/20 backdrop-blur-md flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                Google Play Store
              </span>
            )}
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-left">
          
          <div>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Features & Architecture */}
          {project.features && (
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-[#0e534f] font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#0e534f]" /> Key Features & Architecture
              </h4>
              <div className="space-y-2.5">
                {project.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0e534f] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Used */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#f4f9f8] text-[#094340] border border-[#094340]/12"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 px-6 bg-[#f6faf9] border-t border-[#094340]/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-sunset inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white font-semibold text-xs transition-all"
              >
                <PlayStoreIcon className="w-4 h-4" />
                Play Store
              </a>
            )}

            {project.pubUrl && (
              <a
                href={project.pubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-sunset inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white font-semibold text-xs transition-all"
              >
                <Package className="w-4 h-4" />
                Pub.dev Package
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#e8f3f1] text-[#094340] font-semibold text-xs border border-[#094340]/18 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                Repository
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white hover:bg-[#e8f3f1] text-slate-700 border border-[#094340]/15 text-xs font-medium transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
