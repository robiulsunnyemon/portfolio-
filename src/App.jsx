import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsCounter from './components/StatsCounter';
import PubPackages from './components/PubPackages';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Blogs from './components/Blogs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import BlogReaderPage from './components/BlogReaderPage';
import { getBundledPosts, getLocalDrafts, getCmsSettings, fetchRemotePosts } from './services/githubCms';

function getSlugFromPath(pathname) {
  const match = pathname.match(/^\/blog\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState(() => getSlugFromPath(window.location.pathname));
  const [selectedBlogToRead, setSelectedBlogToRead] = useState(null);
  const [selfHostedBlogs, setSelfHostedBlogs] = useState(() => {
    const bundled = getBundledPosts();
    const local = getLocalDrafts();
    const seen = new Set();
    return [...local, ...bundled].filter((b) => {
      const key = b.slug || b.id;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  });
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Resolve blog post when activeSlug changes (supports direct URL visits & browser back/forward)
  useEffect(() => {
    let cancelled = false;

    async function resolveBlog() {
      if (!activeSlug) {
        setSelectedBlogToRead(null);
        document.title = 'Robiul Suny (রবিউল সানি) | Software Engineer';
        return;
      }

      const bundled = getBundledPosts();
      const local = getLocalDrafts();
      let combined = [...local, ...bundled];

      const settings = getCmsSettings();
      if (settings.token) {
        try {
          const remote = await fetchRemotePosts(settings);
          combined = [...remote, ...combined];
        } catch (_) {
          // fallback to local + bundled
        }
      }

      if (cancelled) return;

      const seen = new Set();
      const unique = combined.filter((b) => {
        const key = b.slug || b.id;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      setSelfHostedBlogs(unique);

      const found = unique.find((b) => b.slug === activeSlug || b.id === activeSlug);
      if (found) {
        setSelectedBlogToRead(found);
        document.title = `${found.title} | Robiul Suny`;
      } else {
        setSelectedBlogToRead(null);
      }
    }

    resolveBlog();
    return () => {
      cancelled = true;
    };
  }, [activeSlug, refreshTrigger]);

  // Listen to browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveSlug(getSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keyboard shortcut: Ctrl + Shift + A or Cmd + Shift + A to open Admin CMS
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openBlogPage = useCallback((blog) => {
    const slug = blog.slug || blog.id;
    window.history.pushState({ slug }, '', `/blog/${encodeURIComponent(slug)}`);
    setActiveSlug(slug);
    setSelectedBlogToRead(blog);
  }, []);

  const navigateHome = useCallback((hash = '#blogs') => {
    const targetUrl = hash ? `/${hash}` : '/';
    window.history.pushState({}, '', targetUrl);
    setActiveSlug(null);
    setSelectedBlogToRead(null);

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-[#0e534f]/20 selection:text-[#094340]">
      {/* Navigation Bar (hidden on dedicated blog reader page to avoid double-header clutter) */}
      {!selectedBlogToRead && (
        <Navbar
          onOpenAdmin={() => setIsAdminOpen(true)}
        />
      )}

      {/* Main Content: Either Full-Page Blog Reader or Portfolio Home */}
      <main className="flex-1">
        {selectedBlogToRead ? (
          <BlogReaderPage
            blog={selectedBlogToRead}
            allSelfHostedBlogs={selfHostedBlogs}
            onBack={() => navigateHome('#blogs')}
            onSelectBlog={openBlogPage}
          />
        ) : (
          <>
            <Hero />
            <StatsCounter />
            <PubPackages />
            <Skills />
            <Projects />
            <Experience />
            <Blogs
              key={refreshTrigger}
              onOpenAdmin={() => setIsAdminOpen(true)}
              onOpenReader={openBlogPage}
            />
            <Contact />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />

      {/* GitHub Git-as-a-CMS Admin Dashboard */}
      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onPostPublished={() => setRefreshTrigger((prev) => prev + 1)}
      />
    </div>
  );
}
