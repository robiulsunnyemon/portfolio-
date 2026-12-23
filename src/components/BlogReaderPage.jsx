import React, { useState, useEffect, useMemo, useRef } from 'react';
import { marked } from 'marked';
import { personalInfo } from '../data/portfolioData';
import awsDomain1Questions from '../data/awsDomain1Questions.json';
import AwsExamSimulator from './AwsExamSimulator';
import TextLogo from './TextLogo';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Check,
  Copy,
  Share2,
  List,
  BookOpen,
  ChevronRight,
  ExternalLink,
  Award,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
}

export default function BlogReaderPage({ blog, allSelfHostedBlogs = [], onBack, onSelectBlog }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState('');
  const [tocItems, setTocItems] = useState([]);
  const articleRef = useRef(null);

  // Render markdown and wrap tables for responsive horizontal scrolling
  const renderedHtml = useMemo(() => {
    if (!blog?.markdown) return '';
    const html = marked.parse(blog.markdown);
    return html
      .replace(/<table>/g, '<div class="table-wrapper"><table>')
      .replace(/<\/table>/g, '</table></div>');
  }, [blog?.markdown]);

  // Assign heading IDs and build Table of Contents after HTML renders
  useEffect(() => {
    if (!articleRef.current) return;
    const headings = Array.from(articleRef.current.querySelectorAll('h2, h3'));
    const seenIds = new Set();
    const items = [];

    headings.forEach((el, idx) => {
      const text = el.textContent?.trim() || '';
      if (!text || text.includes('সূচিপত্র') || text.includes('Table of Contents')) return;

      let id = slugifyHeading(text) || `section-${idx}`;
      if (seenIds.has(id)) {
        id = `${id}-${idx}`;
      }
      seenIds.add(id);
      el.id = id;

      items.push({
        id,
        text,
        level: el.tagName === 'H2' ? 2 : 3,
      });
    });

    setTocItems(items);
    if (items.length > 0) setActiveHeadingId(items[0].id);
  }, [renderedHtml]);

  // Track reading progress and active TOC heading on scroll
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }

      if (articleRef.current) {
        const headings = Array.from(articleRef.current.querySelectorAll('h2[id], h3[id]'));
        let current = '';
        for (const h of headings) {
          const rect = h.getBoundingClientRect();
          if (rect.top <= 130) {
            current = h.id;
          }
        }
        if (current) setActiveHeadingId(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top when blog changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setScrollProgress(0);
  }, [blog?.slug]);

  if (!blog) return null;

  const hasAwsExam = (blog.slug || blog.id) === 'aws-clf-c02-domain-1-cloud-concepts';

  const currentIndex = allSelfHostedBlogs.findIndex((b) => (b.slug || b.id) === (blog.slug || blog.id));
  const prevBlog = currentIndex > 0 ? allSelfHostedBlogs[currentIndex - 1] : null;
  const nextBlog =
    currentIndex >= 0 && currentIndex < allSelfHostedBlogs.length - 1
      ? allSelfHostedBlogs[currentIndex + 1]
      : null;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (_) {
      // ignore clipboard errors
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: blog.title,
          text: blog.subtitle || blog.title,
          url: window.location.href,
        });
      } catch (_) {
        // user cancelled share
      }
    } else {
      handleCopyLink();
    }
  };

  const scrollToHeading = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfdfc] pb-20">
      {/* Top Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-transparent pointer-events-none">
        <div
          className="h-full primary-gradient-bg transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Unified Single Sticky Editorial Header (No overlapping double navbar) */}
      <header className="sticky top-0 z-50 border-b border-[#094340]/10 bg-white/90 backdrop-blur-md shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
              className="shrink-0 scale-90 origin-left hidden sm:block"
              title="Back to Portfolio"
            >
              <TextLogo />
            </a>
            <span className="h-5 w-px bg-[#094340]/15 hidden sm:block shrink-0" />
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#094340] hover:text-[#0e534f] px-3 py-1.5 rounded-xl bg-[#f4f9f8] hover:bg-[#e8f3f1] border border-[#094340]/12 transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Blogs</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 hidden md:block" />
            <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded-md bg-[#0e534f]/10 text-[#094340] font-semibold shrink-0 hidden md:inline-block">
              {blog.category || 'TECH'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasAwsExam && (
              <button
                onClick={() => scrollToHeading('aws-practice-exam')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 transition-colors"
              >
                <Award className="w-3.5 h-3.5 text-amber-600" />
                <span className="hidden sm:inline">100-Q Practice Exam</span>
                <span className="sm:hidden">Exam</span>
              </button>
            )}
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#f4f9f8] hover:bg-[#e8f3f1] text-[#094340] border border-[#094340]/15 transition-colors"
              title="Copy article link"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Copy Link</span>
                </>
              )}
            </button>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-xl btn-sunset text-white transition-all"
              title="Share article"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>
          </div>
        </div>
      </header>

      {/* Article Hero Header (Aligned to max-w-7xl editorial grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 text-left">
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600 mb-4">
            <span className="px-2.5 py-0.5 rounded-full primary-gradient-bg text-white font-mono text-[11px] font-semibold">
              {blog.platform || 'Git-CMS'}
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-[#0e534f]" />
              {blog.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5 font-medium">
              <Clock className="w-3.5 h-3.5 text-[#0e534f]" />
              {blog.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-slate-900 tracking-tight leading-[1.2] mb-4 font-bn">
            {blog.title}
          </h1>

          {blog.subtitle && (
            <p className="text-lg sm:text-xl text-[#0e534f] font-bn font-medium leading-relaxed mb-6">
              {blog.subtitle}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#094340]/12">
          {/* Author mini strip */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full primary-gradient-bg text-white font-bold flex items-center justify-center text-sm shadow-sm">
              RS
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">{personalInfo.name}</div>
              <div className="text-xs text-slate-500">Software Engineer @ {personalInfo.company}</div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {blog.tags?.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-[#f4f9f8] text-[#094340] border border-[#094340]/12"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Cover Image */}
        {blog.image && (
          <div className="mt-7 w-full h-56 sm:h-80 lg:h-[420px] rounded-2xl overflow-hidden shadow-lg border border-[#094340]/12 bg-[#f4f9f8]">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </section>

      {/* Main Content + Sticky Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Article Body */}
          <article className="lg:col-span-8 bg-white rounded-2xl border border-[#094340]/10 shadow-sm p-6 sm:p-10 lg:p-12 text-left">
            {renderedHtml ? (
              <div
                ref={articleRef}
                className="blog-prose font-bn"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            ) : (
              <div className="space-y-4 font-bn text-slate-700">
                <p>{blog.snippet}</p>
                {blog.url && (
                  <a
                    href={blog.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-sunset inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Read Full Article</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}

            {/* Embedded Interactive AWS Exam Simulator */}
            {hasAwsExam && <AwsExamSimulator questions={awsDomain1Questions} />}

            {/* Next / Previous Navigation */}
            {(prevBlog || nextBlog) && (
              <div className="mt-14 pt-8 border-t border-[#094340]/12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {prevBlog ? (
                  <button
                    onClick={() => onSelectBlog(prevBlog)}
                    className="text-left p-4 rounded-xl bg-[#f6faf9] hover:bg-[#eef6f4] border border-[#094340]/12 transition-all group"
                  >
                    <div className="text-[11px] font-mono uppercase text-[#0e534f] flex items-center gap-1 mb-1">
                      <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                      <span>Previous Article</span>
                    </div>
                    <div className="text-sm font-bold text-slate-900 line-clamp-2 font-bn">
                      {prevBlog.title}
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {nextBlog && (
                  <button
                    onClick={() => onSelectBlog(nextBlog)}
                    className="text-right p-4 rounded-xl bg-[#f6faf9] hover:bg-[#eef6f4] border border-[#094340]/12 transition-all group"
                  >
                    <div className="text-[11px] font-mono uppercase text-[#0e534f] flex items-center justify-end gap-1 mb-1">
                      <span>Next Article</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <div className="text-sm font-bold text-slate-900 line-clamp-2 font-bn">
                      {nextBlog.title}
                    </div>
                  </button>
                )}
              </div>
            )}
          </article>

          {/* Sticky Right Sidebar: Table of Contents + Author Box */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 text-left">
            {tocItems.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#094340]/12 shadow-sm p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#094340] pb-3 mb-3 border-b border-[#094340]/10">
                  <List className="w-4 h-4 text-[#0e534f]" />
                  <span>On This Page</span>
                </div>
                <nav className="space-y-1 max-h-[55vh] overflow-y-auto pr-1">
                  {tocItems.map((item) => {
                    const isActive = activeHeadingId === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => scrollToHeading(item.id)}
                        className={`w-full text-left text-xs sm:text-[13px] py-1.5 px-2.5 rounded-lg transition-colors font-bn leading-snug ${
                          item.level === 3 ? 'pl-5' : ''
                        } ${
                          isActive
                            ? 'bg-[#0e534f]/10 text-[#094340] font-bold border-l-2 border-[#0e534f]'
                            : 'text-slate-600 hover:text-[#094340] hover:bg-[#f4f9f8]'
                        }`}
                      >
                        {item.text}
                      </button>
                    );
                  })}
                  {hasAwsExam && (
                    <button
                      onClick={() => scrollToHeading('aws-practice-exam')}
                      className="w-full text-left text-xs sm:text-[13px] py-2 px-2.5 mt-2 rounded-lg bg-[#0e534f]/10 hover:bg-[#0e534f]/15 text-[#094340] font-bold flex items-center gap-1.5 border border-[#0e534f]/20 transition-colors"
                    >
                      <Award className="w-3.5 h-3.5 text-[#0e534f] shrink-0" />
                      <span>100-Question AWS Practice Exam</span>
                    </button>
                  )}
                </nav>
              </div>
            )}

            {/* Author Card */}
            <div className="bg-white rounded-2xl border border-[#094340]/12 shadow-sm p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full primary-gradient-bg text-white font-bold flex items-center justify-center text-sm">
                  RS
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{personalInfo.name}</h4>
                  <p className="text-xs text-slate-500">{personalInfo.role} @ {personalInfo.company}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 font-bn leading-relaxed">
                Flutter, Dart, Python FastAPI, Spring Boot এবং AWS ক্লাউড আর্কিটেকচার নিয়ে নিয়মিত টেকনিক্যাল লেখালেখি।
              </p>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-[#f4f9f8] text-slate-700 hover:text-[#094340] border border-[#094340]/10 transition-colors"
                  title="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-[#f4f9f8] text-slate-700 hover:text-[#094340] border border-[#094340]/10 transition-colors"
                  title="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <button
                  onClick={onBack}
                  className="ml-auto text-xs font-semibold text-[#0e534f] hover:text-[#094340] inline-flex items-center gap-1"
                >
                  <span>More Articles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
