import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, ExternalLink, Cpu, Layers, Sparkles, CheckCircle2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

export default function ProjectModal({ project, isOpen, onClose }) {
  const handleBack = () => {
    onClose();
    const targetId = project?.id === 'voice-ai-assistant' ? 'startup' : 'projects';
    setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleBack();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, project]);

  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBack}
          className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl bg-surface border border-accent-primary/30 rounded-2xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(134,239,172,0.15)] z-10 my-8 max-h-[88vh] overflow-y-auto"
        >
          {/* Top Bar with Clear Back Button */}
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-subtle">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-surface-elevated border border-accent-primary/40 text-accent-primary hover:bg-accent-primary hover:text-page text-xs font-mono font-semibold transition-all shadow-glow-sm hover:scale-[1.02] active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </button>

            <button
              type="button"
              onClick={handleBack}
              className="p-1.5 rounded-xl bg-surface-elevated border border-subtle text-text-muted hover:text-accent-primary hover:border-accent-primary transition-colors focus:outline-none"
              aria-label="Close and return to portfolio"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Header */}
          <div className="mb-6">
            <span className="inline-block px-3 py-1 rounded-md bg-surface-elevated text-accent-secondary border border-subtle text-xs font-mono uppercase tracking-wider mb-2">
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-text-heading leading-tight">
              {project.title}
            </h3>
            <p className="text-sm font-mono text-accent-primary/90 mt-1">
              {project.subtitle}
            </p>
          </div>

          {/* Description */}
          <div className="space-y-4 mb-6 text-sm sm:text-base text-text-body leading-relaxed">
            <p>{project.longDescription || project.description}</p>
          </div>

          {/* Models / Architecture Breakdown if Satellite Project */}
          {project.modelsUsed && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Cpu className="w-4 h-4 text-accent-primary" />
                <h4 className="text-sm font-mono font-semibold text-text-heading uppercase tracking-wider">
                  Deep Learning Models & Modules
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.modelsUsed.map((model, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-surface-elevated border border-subtle flex flex-col justify-between"
                  >
                    <span className="text-sm font-bold text-accent-soft font-heading">
                      {model.name}
                    </span>
                    <span className="text-xs text-text-muted mt-1 leading-normal">
                      {model.purpose}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Capabilities if Voice Assistant */}
          {project.keyCapabilities && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-accent-primary" />
                <h4 className="text-sm font-mono font-semibold text-text-heading uppercase tracking-wider">
                  Key Capabilities & Features
                </h4>
              </div>
              <div className="space-y-2.5">
                {project.keyCapabilities.map((cap, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-body p-2.5 rounded-lg bg-surface-elevated/50 border border-subtle">
                    <CheckCircle2 className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pipeline flow if Satellite Project */}
          {project.pipelineSteps && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-4 h-4 text-accent-primary" />
                <h4 className="text-sm font-mono font-semibold text-text-heading uppercase tracking-wider">
                  Processing Pipeline Stages
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {project.pipelineSteps.map((step) => (
                  <div key={step.step} className="p-3 rounded-xl bg-surface-elevated/70 border border-subtle">
                    <span className="text-[10px] font-mono text-accent-primary block mb-1">
                      STAGE {step.step}
                    </span>
                    <span className="text-xs font-semibold text-text-heading block mb-1">
                      {step.name}
                    </span>
                    <span className="text-[11px] text-text-muted leading-tight block">
                      {step.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="mb-8">
            <span className="text-xs font-mono text-text-muted block mb-2">Technologies Used:</span>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-surface-elevated border border-subtle text-accent-secondary font-mono text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links / Buttons */}
          <div className="pt-4 border-t border-subtle flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.links.github && project.links.github !== '#' && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-elevated border border-subtle hover:border-accent-primary text-text-heading hover:text-accent-primary text-xs font-mono font-semibold transition-all"
                >
                  <FaGithub className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              )}

              {project.links.demo && project.links.demo !== '#' && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent-primary/10 border border-accent-primary/40 text-accent-primary hover:bg-accent-primary/20 text-xs font-mono font-semibold transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Project Demo</span>
                </a>
              )}

              {(!project.links.github || project.links.github === '#') && (!project.links.demo || project.links.demo === '#') && (
                <span className="text-xs font-mono text-accent-secondary">
                  Complete architecture details documented above
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_20px_rgba(134,239,172,0.35)] hover:shadow-[0_0_30px_rgba(134,239,172,0.55)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
