import React from 'react';
import { marked } from 'marked';
import { 
  X, 
  Calendar, 
  Clock, 
  ExternalLink, 
  Share2, 
  Tag, 
  Sparkles,
  BookOpen,
  ArrowLeft
} from 'lucide-react';
import { HashnodeIcon, GithubIcon } from './Icons';

export default function BlogReaderModal({ blog, onClose }) {
  if (!blog) return null;

  // Convert markdown to HTML safely using marked
  const renderedHtml = blog.markdown ? marked.parse(blog.markdown) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#094340]/45 backdrop-blur-md animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose}></div>

      <div className="relative w-full max-w-4xl bg-white border border-[#094340]/15 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col text-left">
        
        {/* Top Header Bar */}
        <div className="px-6 py-4 teal-grid-surface border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors flex items-center gap-1.5 text-xs font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <span className="text-white/30">|</span>
            <span className="text-xs font-mono text-teal-100 bg-white/12 px-2 py-0.5 rounded border border-white/20">
              {blog.category?.toUpperCase() || 'TECH'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {blog.url && (
              <a
                href={blog.url}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-teal-100 hover:text-white flex items-center gap-1 transition-colors"
              >
                <span>View Source</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-6">
          
          {/* Cover image if present */}
          {blog.image && (
            <div className="w-full h-56 sm:h-72 rounded-xl overflow-hidden relative shadow-md border border-[#094340]/10">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Meta Info */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1 text-slate-700 font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#0e534f]" />
                {blog.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 text-slate-700 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#0e534f]" />
                {blog.readTime}
              </span>
              <span>•</span>
              <span className="px-2 py-0.5 rounded bg-[#0e534f]/10 text-[#094340] font-mono text-[11px] font-semibold border border-[#0e534f]/20">
                {blog.platform || 'GitHub Git-CMS'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {blog.title}
            </h1>

            {blog.subtitle && (
              <p className="text-base sm:text-lg font-bn text-[#0e534f] leading-relaxed font-semibold">
                {blog.subtitle}
              </p>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {blog.tags?.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-[#f4f9f8] text-[#094340] border border-[#094340]/12"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[#094340]/12 pt-6">
            {/* If markdown content is available */}
            {renderedHtml ? (
              <div 
                className="prose max-w-none text-slate-700 leading-relaxed space-y-4 font-bn text-base
                  prose-headings:text-slate-900 prose-headings:font-bold prose-headings:tracking-tight
                  prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg
                  prose-a:text-[#0e534f] prose-a:underline hover:prose-a:text-[#094340]
                  prose-code:text-[#094340] prose-code:bg-[#f4f9f8] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-xs
                  prose-pre:bg-[#094340] prose-pre:text-teal-50 prose-pre:p-4 prose-pre:rounded-xl
                  prose-blockquote:border-l-4 prose-blockquote:border-[#0e534f] prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-slate-600
                  prose-ul:list-disc prose-ul:pl-5 prose-ol:list-decimal prose-ol:pl-5
                  prose-img:rounded-xl prose-img:shadow-md"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            ) : (
              /* Fallback snippet for external Hashnode blogs */
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-[#f6faf9] border border-[#094340]/12 space-y-3 font-bn">
                  <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                    {blog.snippet}
                  </p>
                  <p className="text-xs text-slate-500 font-sans">
                    This article is published on your verified Hashnode publication. Click below to read the complete article on Hashnode:
                  </p>
                </div>

                <div className="text-center pt-2">
                  <a
                    href={blog.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-sunset inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm transition-all hover:scale-[1.02]"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Read Full Article on Hashnode</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
