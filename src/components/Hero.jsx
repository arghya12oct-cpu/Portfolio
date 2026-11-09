import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileDown, Sparkles, ExternalLink, Mail, Trophy, Brain, Terminal } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '../data';

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for cycling roles
  useEffect(() => {
    const fullText = personalInfo.rolesCycling[currentRoleIndex];
    let timer;

    if (!isDeleting) {
      if (displayText.length < fullText.length) {
        timer = setTimeout(() => {
          setDisplayText(fullText.slice(0, displayText.length + 1));
        }, 80);
      } else {
        // Pause before backspacing
        timer = setTimeout(() => setIsDeleting(true), 1800);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(fullText.slice(0, displayText.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % personalInfo.rolesCycling.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-page"
    >
      {/* Background Dot Grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-75 pointer-events-none" />

      {/* Radial Light Green Ambient Glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(134,239,172,0.12) 0%, rgba(110,231,183,0.04) 45%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative max-w-[1200px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Intro & Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-subtle shadow-glow-sm mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-primary" />
            </span>
            <span className="text-xs font-mono font-medium text-accent-soft tracking-wider">
              {personalInfo.badge}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-text-heading tracking-tight leading-[1.15] mb-4 break-words">
            Hi, I'm{' '}
            <span className="block sm:inline bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>

          {/* Animated Cycling Role */}
          <div className="h-9 sm:h-11 flex items-center mb-6">
            <span className="text-base sm:text-xl lg:text-2xl font-mono font-semibold text-accent-secondary flex items-center">
              <span>{displayText}</span>
              <span className="inline-block w-[3px] h-5 sm:h-7 bg-accent-primary ml-1.5 animate-pulse" />
            </span>
          </div>

          {/* Intro statement */}
          <p className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mb-8">
            Passionate about <span className="text-accent-soft font-medium">AI/ML</span>. Solving <span className="text-accent-primary font-medium">DSA in C++ at LeetCode & GFG</span>, and turning ideas into impactful, real-world tools through collaborative engineering.
          </p>

          {/* Action & Direct Navigation Interface */}
          <div className="w-full mb-8 space-y-3.5">
            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-heading font-semibold text-sm text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_25px_rgba(134,239,172,0.35)] hover:shadow-[0_0_35px_rgba(134,239,172,0.55)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-page"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.resumePath}
                download="Arghya_Mukherjee_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-mono text-xs font-semibold text-accent-primary bg-surface/90 border border-accent-primary/40 hover:border-accent-primary hover:bg-surface-elevated hover:shadow-glow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-page"
                aria-label="Download Arghya Mukherjee's Resume (PDF)"
              >
                <FileDown className="w-4 h-4" />
                <span>Resume</span>
              </a>
            </div>

            {/* Quick Section Directory Bar */}
            <div className="p-3 sm:p-3.5 rounded-2xl bg-surface/70 border border-subtle backdrop-blur-md">
              <div className="flex items-center mb-2.5">
                <span className="text-[11px] font-mono text-accent-soft uppercase tracking-wider flex items-center gap-1.5 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse shadow-[0_0_8px_#86EFAC]" />
                  Jump to Section:
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="#about"
                  className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_15px_rgba(134,239,172,0.25)] hover:shadow-[0_0_25px_rgba(134,239,172,0.5)] hover:scale-[1.05] active:scale-[0.96] transition-all duration-200"
                >
                  About
                </a>

                <a
                  href="#education"
                  className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_15px_rgba(134,239,172,0.25)] hover:shadow-[0_0_25px_rgba(134,239,172,0.5)] hover:scale-[1.05] active:scale-[0.96] transition-all duration-200"
                >
                  Education
                </a>

                <a
                  href="#startup"
                  className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_15px_rgba(134,239,172,0.25)] hover:shadow-[0_0_25px_rgba(134,239,172,0.5)] hover:scale-[1.05] active:scale-[0.96] transition-all duration-200"
                >
                  Startup
                </a>

                <a
                  href="#skills"
                  className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_15px_rgba(134,239,172,0.25)] hover:shadow-[0_0_25px_rgba(134,239,172,0.5)] hover:scale-[1.05] active:scale-[0.96] transition-all duration-200"
                >
                  Skills
                </a>

                <a
                  href="#achievements"
                  className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_15px_rgba(134,239,172,0.25)] hover:shadow-[0_0_25px_rgba(134,239,172,0.5)] hover:scale-[1.05] active:scale-[0.96] transition-all duration-200"
                >
                  Achievements
                </a>

                <a
                  href="#why-gdg"
                  className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_15px_rgba(134,239,172,0.25)] hover:shadow-[0_0_25px_rgba(134,239,172,0.5)] hover:scale-[1.05] active:scale-[0.96] transition-all duration-200"
                >
                  Why GDG HITK?
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_15px_rgba(134,239,172,0.25)] hover:shadow-[0_0_25px_rgba(134,239,172,0.5)] hover:scale-[1.05] active:scale-[0.96] transition-all duration-200"
                >
                  Contact
                </a>
              </div>
            </div>
          </div>

          {/* Social Links: LinkedIn first, Gmail second, GitHub last with luminous glowing green borders */}
          <div className="flex items-center gap-4 pt-1">
            <span className="text-xs font-mono text-accent-soft uppercase tracking-wider font-semibold">
              Connect:
            </span>
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn Profile: Arghya Mukherjee"
                className="w-11 h-11 rounded-xl bg-surface-elevated/90 border border-accent-primary flex items-center justify-center text-accent-primary shadow-[0_0_18px_rgba(134,239,172,0.45),inset_0_0_10px_rgba(134,239,172,0.15)] hover:shadow-[0_0_28px_rgba(134,239,172,0.75),inset_0_0_14px_rgba(134,239,172,0.25)] hover:scale-110 active:scale-95 transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedinIn className="w-4 h-4 drop-shadow-[0_0_6px_rgba(134,239,172,0.8)]" />
              </a>

              <a
                href={personalInfo.social.email}
                target="_blank"
                rel="noopener noreferrer"
                title="Directly send email via Gmail (arghya12oct@gmail.com)"
                className="w-11 h-11 rounded-xl bg-surface-elevated/90 border border-accent-primary flex items-center justify-center text-accent-primary shadow-[0_0_18px_rgba(134,239,172,0.45),inset_0_0_10px_rgba(134,239,172,0.15)] hover:shadow-[0_0_28px_rgba(134,239,172,0.75),inset_0_0_14px_rgba(134,239,172,0.25)] hover:scale-110 active:scale-95 transition-all duration-300"
                aria-label="Send Email via Gmail"
              >
                <Mail className="w-4 h-4 drop-shadow-[0_0_6px_rgba(134,239,172,0.8)]" />
              </a>

              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Profile: arghya12oct-cpu"
                className="w-11 h-11 rounded-xl bg-surface-elevated/90 border border-accent-primary flex items-center justify-center text-accent-primary shadow-[0_0_18px_rgba(134,239,172,0.45),inset_0_0_10px_rgba(134,239,172,0.15)] hover:shadow-[0_0_28px_rgba(134,239,172,0.75),inset_0_0_14px_rgba(134,239,172,0.25)] hover:scale-110 active:scale-95 transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <FaGithub className="w-4 h-4 drop-shadow-[0_0_6px_rgba(134,239,172,0.8)]" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Stylized Profile Card with Non-Overlapping Floating Satellite Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center items-center relative py-8 px-2 lg:pr-12"
        >
          <div className="relative w-64 sm:w-80 h-64 sm:h-80 flex items-center justify-center mx-auto">
            {/* Subtle multi-layer ambient glows */}
            <div className="absolute inset-0 rounded-full bg-accent-primary/5 blur-2xl pointer-events-none" />
            <div className="absolute -inset-4 rounded-full border border-accent-primary/15 pointer-events-none" />
            <div className="absolute -inset-8 rounded-full border border-accent-primary/5 pointer-events-none" />

            {/* Profile Avatar Card */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-surface border-2 border-accent-primary/30 p-2.5 shadow-[0_0_40px_rgba(134,239,172,0.14)] hover:shadow-[0_0_55px_rgba(134,239,172,0.25)] transition-all duration-500 flex items-center justify-center overflow-hidden group">
              {/* Inner Circle / Center Title: ARGHYA MUKHERJEE once with no repetition */}
              <div className="w-full h-full rounded-full bg-gradient-to-br from-surface-elevated via-surface to-page flex flex-col items-center justify-center border border-accent-primary/20 relative overflow-hidden p-4">
                <div className="absolute inset-0 bg-dot-grid opacity-20" />
                <div className="flex flex-col items-center justify-center text-center leading-tight relative z-10 select-none">
                  <span className="font-heading font-extrabold text-xl sm:text-2xl text-accent-primary tracking-wider drop-shadow-[0_0_12px_rgba(134,239,172,0.35)] block">
                    ARGHYA
                  </span>
                  <span className="font-heading font-extrabold text-xl sm:text-2xl text-accent-primary tracking-wider drop-shadow-[0_0_12px_rgba(134,239,172,0.35)] block mt-0.5">
                    MUKHERJEE
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Mini Badge 1: AI-ML Models (Top-Left) */}
            <motion.div
              animate={{ y: [-4, 5, -4] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 -left-4 sm:-left-12 px-3.5 py-2 rounded-xl bg-surface/95 backdrop-blur-md border border-accent-primary/30 shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center gap-2.5 z-20 hover:border-accent-primary transition-colors whitespace-nowrap"
            >
              <div className="w-7 h-7 rounded-lg bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center text-accent-primary shrink-0">
                <Brain className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold text-text-heading font-heading leading-tight">AI-ML Models</span>
                <span className="text-[10px] font-mono text-accent-secondary leading-tight mt-0.5">Model Training & Implementing</span>
              </div>
            </motion.div>

            {/* Floating Mini Badge 2: DSA in C++ (Upper Position, aligned above name's first line and tangent to circle) */}
            <motion.div
              animate={{ y: [5, -4, 5] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-[18%] sm:top-[20%] -translate-y-1/2 left-[calc(50%+86px)] sm:left-[calc(50%+104px)] px-3.5 py-2 rounded-xl bg-surface/95 backdrop-blur-md border border-accent-primary/30 shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center gap-2.5 z-20 hover:border-accent-primary transition-colors whitespace-nowrap"
            >
              <div className="w-7 h-7 rounded-lg bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center text-accent-primary shrink-0">
                <Terminal className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold text-text-heading font-heading leading-tight">DSA in C++</span>
                <span className="text-[10px] font-mono text-accent-secondary leading-tight mt-0.5">Data Structures & Algorithms</span>
              </div>
            </motion.div>

            {/* Floating Mini Badge 3: 2 Hackathon Finalist (Bottom-Right side of the circle) */}
            <motion.div
              animate={{ y: [-4, 5, -4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-6 -right-2 sm:-right-8 lg:-right-10 px-4 py-2.5 rounded-xl bg-surface/95 backdrop-blur-md border border-accent-primary/30 shadow-[0_10px_25px_rgba(0,0,0,0.6)] flex items-center gap-2.5 z-20 hover:border-accent-primary transition-colors whitespace-nowrap"
            >
              <div className="w-7 h-7 rounded-lg bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center text-accent-primary shrink-0">
                <Trophy className="w-4 h-4" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-semibold text-text-heading font-heading leading-tight">
                  2 Hackathon Finalist
                </span>
                <span className="text-[10px] font-mono text-accent-secondary leading-tight mt-0.5">
                  Double Slash, Hacktoberfest,
                </span>
                <span className="text-[10px] font-mono text-accent-secondary leading-tight">
                  HackTonix...
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-accent-primary transition-colors focus:outline-none"
        aria-label="Scroll down to about section"
      >
        <span className="text-[11px] font-mono uppercase tracking-widest text-text-muted">Scroll Down</span>
        <div className="w-5 h-8 rounded-full border border-accent-primary/40 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-1.5 rounded-full bg-accent-primary shadow-[0_0_6px_#86EFAC]"
          />
        </div>
      </a>
    </section>
  );
}
