import { useState, useEffect } from 'react';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { personalInfo, navLinks } from '../data';

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-page border-t border-subtle py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Monogram */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-surface border border-accent-primary/40 flex items-center justify-center font-mono font-bold text-accent-primary text-sm shadow-glow-sm">
            AM
          </div>
          <div>
            <span className="font-heading font-bold text-text-heading text-sm block">
              Arghya Mukherjee
            </span>
            <span className="text-[11px] font-mono text-text-muted">
              {personalInfo.role}
            </span>
          </div>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-text-muted">
          {navLinks.slice(0, 6).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-accent-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="hover:text-accent-primary transition-colors text-accent-secondary"
          >
            Contact
          </a>
        </div>

        {/* Attribution */}
        <div className="text-center md:text-right text-xs font-mono text-text-muted">
          <p>
            Designed & Built by{' '}
            <span className="text-accent-soft font-semibold">Arghya Mukherjee</span>
          </p>
          <p className="text-[11px] text-text-muted/70 mt-0.5">
            Prepared with dedication for your organization
          </p>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 left-8 z-40 w-11 h-11 rounded-xl bg-surface border border-accent-primary/50 text-accent-primary hover:bg-surface-elevated hover:border-accent-primary hover:shadow-[0_0_20px_rgba(134,239,172,0.35)] flex items-center justify-center transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-accent-primary"
          title="Scroll to top"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </footer>
  );
}
