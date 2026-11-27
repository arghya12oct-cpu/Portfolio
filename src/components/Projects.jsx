import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Satellite, Layers, Info } from 'lucide-react';
import { projects } from '../data';

export default function Projects({ onOpenModal }) {
  const satelliteProject = projects.find(p => p.id === 'satellite-analysis');

  return (
    <section id="projects" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-page-alt relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-accent-primary uppercase tracking-widest block mb-2">
            03 / Featured Project
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-heading tracking-tight">
            AI/ML & Computer Vision Research
          </h2>
          <div className="mt-4 w-full h-[3px] rounded-full bg-gradient-to-r from-accent-primary via-accent-primary/30 to-transparent shadow-[0_0_10px_rgba(134,239,172,0.25)]" />
          <p className="text-sm sm:text-base text-text-muted mt-3 max-w-2xl">
            Applied deep learning research built for the ISRO Hackathon problem statement, featuring self-supervised vision transformers and multimodal remote sensing.
          </p>
        </div>

        {/* Featured Project Card */}
        {satelliteProject && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden group hover:border-accent-primary/40 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_35px_rgba(134,239,172,0.18)]"
          >
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent-primary/5 rounded-full blur-3xl pointer-events-none group-hover:bg-accent-primary/10 transition-all" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Info & Details */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  {/* Category & Hackathons Pill */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface-elevated border border-accent-primary/30 text-accent-primary font-mono text-xs font-medium">
                      <Satellite className="w-3.5 h-3.5" />
                      <span>{satelliteProject.category}</span>
                    </span>
                    <span className="px-3 py-1 rounded-md bg-surface border border-subtle text-text-muted font-mono text-xs">
                      ISRO Hackathon • Hack2Skills • Hack Heritage 2026
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-text-heading group-hover:text-accent-soft transition-colors leading-tight mb-3">
                    {satelliteProject.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-sm sm:text-base text-text-body leading-relaxed mb-6">
                    {satelliteProject.description}
                  </p>

                  {/* Deep Learning Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-surface-elevated/70 border border-subtle">
                      <span className="text-xs font-mono text-accent-primary block mb-0.5">
                        Vision Transformers
                      </span>
                      <span className="text-xs text-text-body">
                        Meta's DINOv3 for self-supervised multi-temporal delta detection.
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-surface-elevated/70 border border-subtle">
                      <span className="text-xs font-mono text-accent-secondary block mb-0.5">
                        Atmospheric Preprocessing
                      </span>
                      <span className="text-xs text-text-body">
                        OmniCloudMask for automated satellite cloud masking and filtering.
                      </span>
                    </div>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {satelliteProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="tech-chip px-2.5 py-1 rounded-lg bg-surface border border-subtle text-text-muted group-hover:text-accent-secondary group-hover:border-accent-primary/25 transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-subtle">
                  <button
                    onClick={() => onOpenModal(satelliteProject)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_20px_rgba(134,239,172,0.3)] hover:shadow-[0_0_28px_rgba(134,239,172,0.45)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Info className="w-4 h-4" />
                    <span>View Architecture Details</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Stylized Interactive Pipeline Diagram */}
              <div className="lg:col-span-5">
                <div className="p-5 sm:p-6 rounded-2xl bg-surface border border-accent-primary/20 shadow-inner relative overflow-hidden">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-subtle">
                    <span className="text-xs font-mono font-semibold text-accent-soft flex items-center gap-2">
                      <Layers className="w-4 h-4 text-accent-primary" />
                      <span>End-to-End Pipeline</span>
                    </span>
                    <span className="text-[10px] font-mono text-accent-secondary bg-surface-elevated px-2 py-0.5 rounded border border-subtle">
                      Flow Architecture
                    </span>
                  </div>

                  {/* Flow Stages */}
                  <div className="space-y-3 relative">
                    {/* Stage 1 */}
                    <div className="p-3.5 rounded-xl bg-surface-elevated/90 border border-subtle flex items-center justify-between group/stage hover:border-accent-primary/40 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-surface border border-accent-primary/40 flex items-center justify-center font-mono text-[11px] font-bold text-accent-primary">
                          1
                        </span>
                        <div>
                          <span className="text-xs font-semibold text-text-heading block">
                            Satellite Imagery Feeds
                          </span>
                          <span className="text-[11px] text-text-muted font-mono">
                            Multi-temporal & Kaggle data
                          </span>
                        </div>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-accent-primary animate-ping" />
                    </div>

                    {/* Connector Arrow */}
                    <div className="flex justify-center -my-1 text-accent-primary/40">
                      <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                        <path d="M8 0V14M8 14L4 10M8 14L12 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>

                    {/* Stage 2 */}
                    <div className="p-3.5 rounded-xl bg-surface-elevated/90 border border-subtle flex items-center justify-between group/stage hover:border-accent-primary/40 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-surface border border-accent-primary/40 flex items-center justify-center font-mono text-[11px] font-bold text-accent-primary">
                          2
                        </span>
                        <div>
                          <span className="text-xs font-semibold text-text-heading block">
                            Cloud Filtering & Masking
                          </span>
                          <span className="text-[11px] text-accent-secondary font-mono">
                            OmniCloudMask Algorithm
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface text-text-muted">
                        Noise Clean
                      </span>
                    </div>

                    {/* Connector Arrow */}
                    <div className="flex justify-center -my-1 text-accent-primary/40">
                      <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                        <path d="M8 0V14M8 14L4 10M8 14L12 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>

                    {/* Stage 3 */}
                    <div className="p-3.5 rounded-xl bg-surface-elevated/90 border border-subtle flex items-center justify-between group/stage hover:border-accent-primary/40 transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-surface border border-accent-primary/40 flex items-center justify-center font-mono text-[11px] font-bold text-accent-primary">
                          3
                        </span>
                        <div>
                          <span className="text-xs font-semibold text-text-heading block">
                            Semantic Retrieval
                          </span>
                          <span className="text-[11px] text-accent-secondary font-mono">
                            RemoteCLIP & GeoRS-CLIP
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface text-text-muted">
                        Embeddings
                      </span>
                    </div>

                    {/* Connector Arrow */}
                    <div className="flex justify-center -my-1 text-accent-primary/40">
                      <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                        <path d="M8 0V14M8 14L4 10M8 14L12 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>

                    {/* Stage 4 */}
                    <div className="p-3.5 rounded-xl bg-surface-elevated/90 border border-accent-primary/40 shadow-glow-sm flex items-center justify-between group/stage">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-accent-primary/20 border border-accent-primary flex items-center justify-center font-mono text-[11px] font-bold text-accent-primary">
                          4
                        </span>
                        <div>
                          <span className="text-xs font-semibold text-text-heading block">
                            Temporal Change Detection
                          </span>
                          <span className="text-[11px] text-accent-soft font-mono">
                            DINOv3 Vision Transformer
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent-primary/10 text-accent-primary font-semibold">
                        Delta Map
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
