import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { personalInfo, navLinks } from '../data';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor scroll for navbar styling and active section spy
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Section spy logic
      const sections = navLinks.map(link => link.href.replace('#', ''));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const el = document.getElementById(sectionId);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionId);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-page/80 backdrop-blur-md border-b border-subtle shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Monogram Logo "AM" */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus:ring-2 focus:ring-accent-primary rounded-xl min-w-0"
          aria-label="Arghya Mukherjee - Home"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-surface border border-accent-primary/40 flex items-center justify-center font-mono font-bold text-accent-primary text-sm sm:text-base shadow-[0_0_15px_rgba(134,239,172,0.18)] group-hover:border-accent-primary group-hover:shadow-[0_0_22px_rgba(134,239,172,0.35)] transition-all duration-300 shrink-0">
            AM
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-heading font-bold text-text-heading text-xs sm:text-sm tracking-wide group-hover:text-accent-primary transition-colors truncate">
              Arghya Mukherjee
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono text-accent-secondary/80 -mt-0.5 truncate">
              HITK CSE • AWS
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 text-xs xl:text-sm font-medium transition-colors duration-200 rounded-md focus:outline-none focus:ring-1 focus:ring-accent-primary ${
                  isActive
                    ? 'text-accent-primary font-semibold'
                    : 'text-text-muted hover:text-text-heading'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-2 right-2 h-[2px] bg-accent-primary rounded-full shadow-[0_0_8px_rgba(134,239,172,0.8)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Resume Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-accent-primary border border-accent-primary/40 bg-surface/60 hover:bg-surface-elevated hover:border-accent-primary hover:shadow-[0_0_15px_rgba(134,239,172,0.2)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-primary"
            aria-label="View Arghya Mukherjee's Resume (PDF)"
            title="View Resume in browser"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-surface border border-subtle text-text-heading hover:text-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-page/95 backdrop-blur-xl border-b border-subtle overflow-hidden px-4 py-4"
          >
            <div className="flex flex-col gap-1 max-w-[1200px] mx-auto">
              {navLinks.map((link) => {
                const sectionId = link.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-surface-elevated text-accent-primary border-l-2 border-accent-primary'
                        : 'text-text-muted hover:text-text-heading hover:bg-surface/50'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shadow-[0_0_8px_#86EFAC]" />}
                  </a>
                );
              })}

              <div className="pt-3 mt-2 border-t border-subtle">
                <a
                  href={personalInfo.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-mono font-medium text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_20px_rgba(134,239,172,0.3)]"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume (PDF)</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
