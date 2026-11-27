import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Languages, Sparkles, Target, Compass, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data';

export default function About() {
  return (
    <section id="about" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-page-alt relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-accent-primary uppercase tracking-widest block mb-2">
            01 / About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-heading tracking-tight">
            Background & Technical Focus
          </h2>
          <div className="mt-4 w-full h-[3px] rounded-full bg-gradient-to-r from-accent-primary via-accent-primary/30 to-transparent shadow-[0_0_10px_rgba(134,239,172,0.25)]" />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Bio & Core Mission */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-surface-elevated border border-accent-primary/20 text-accent-secondary text-xs font-mono font-medium">
                <Target className="w-3.5 h-3.5 text-accent-primary" />
                <span>Professional Profile & Vision</span>
              </div>

              <p className="text-base sm:text-lg text-text-heading font-semibold leading-relaxed">
                {personalInfo.bio}
              </p>

              <div className="relative p-4 rounded-xl bg-surface-elevated/60 border-l-2 border-accent-primary border border-subtle">
                <blockquote className="text-sm text-text-muted italic leading-relaxed">
                  "{personalInfo.objective}"
                </blockquote>
              </div>

              <p className="text-sm text-text-body leading-relaxed">
                Whether implementing self-supervised vision transformers like DINOv3 for multi-temporal satellite change analysis, or integrating Google's Gemini API for voice-driven PC automation at the Hult Prize event, I thrive at the intersection of engineering curiosity and real-world execution.
              </p>

              {/* Core Strengths Chips */}
              <div className="pt-2 flex flex-wrap gap-2">
                {[
                  "Dedicated & Hardworking",
                  "Problem Solving",
                  "Team-Oriented",
                  "Growth Mindset"
                ].map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-subtle text-xs text-accent-soft font-mono hover:border-accent-primary/30 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quick Facts Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden group hover:border-accent-primary/40 transition-all duration-300">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-subtle">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-subtle flex items-center justify-center text-accent-primary">
                    <Compass className="w-4 h-4" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-text-heading">
                    Quick Facts
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-accent-primary/80 px-2 py-0.5 rounded bg-surface border border-subtle">
                  Verified
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-subtle flex items-center justify-center text-accent-secondary shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-text-muted block">Location</span>
                    <span className="text-sm font-semibold text-text-heading">
                      Anandpur, Kolkata, India
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-subtle flex items-center justify-center text-accent-secondary shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-text-muted block">Current Degree</span>
                    <span className="text-sm font-semibold text-text-heading">
                      B.Tech in Computer Science Engineering
                    </span>
                    <span className="text-xs text-accent-secondary block font-mono mt-0.5">
                      Heritage Institute of Technology (HITK)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-subtle flex items-center justify-center text-accent-secondary shrink-0 mt-0.5">
                    <Languages className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-text-muted block">Languages of Communication</span>
                    <span className="text-sm font-semibold text-text-heading">
                      English, Bengali, Hindi
                    </span>
                    <span className="text-xs text-text-muted block mt-0.5">
                      Trilingual verbal & technical proficiency
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-subtle flex items-center justify-center text-accent-secondary shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-text-muted block">Key Technical Interests</span>
                    <span className="text-sm font-semibold text-text-heading">
                      AI/ML, Robotics, Data Analytics, Hackathons
                    </span>
                  </div>
                </div>
              </div>

              {/* Professional Goal Highlight */}
              <div className="mt-6 pt-5 border-t border-subtle">
                <div className="p-3.5 rounded-xl bg-surface-elevated/70 border border-accent-primary/20 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs font-heading font-semibold text-accent-soft">
                      Your Organization
                    </span>
                    <span className="text-[11px] text-text-muted">Target Organization</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-accent-primary/10 text-accent-primary font-mono text-xs font-medium">
                    Eager to Learn & Build
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
