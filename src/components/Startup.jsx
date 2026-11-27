import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Sparkles, Volume2, Globe, Monitor, Info, Rocket, CheckCircle2, Radio } from 'lucide-react';
import { projects } from '../data';

export default function Startup({ onOpenModal }) {
  const startupProject = projects.find(p => p.id === 'voice-ai-assistant');
  const [isListening, setIsListening] = useState(false);
  const [voiceStep, setVoiceStep] = useState(0);

  const voiceStages = [
    {
      status: "Listening...",
      speech: "Listening to your voice...",
      action: "Python speech recognition listening • Waiting for command..."
    },
    {
      status: "Voice Command Perceived",
      speech: '"Open Google Chrome & explain quantum computing"',
      action: "Command parsed • Triggering Gemini API & local OS subprocess"
    },
    {
      status: "Executing & Speaking",
      speech: '"Google Chrome launched. Quantum computing leverages superposition and entanglement..."',
      action: "✓ Google Chrome launched on PC • Gemini voice response synthesized"
    }
  ];

  useEffect(() => {
    let timer;
    if (isListening) {
      if (voiceStep === 0) {
        timer = setTimeout(() => setVoiceStep(1), 2200);
      } else if (voiceStep === 1) {
        timer = setTimeout(() => setVoiceStep(2), 2600);
      }
    }
    return () => clearTimeout(timer);
  }, [isListening, voiceStep]);

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      setVoiceStep(0);
    } else {
      setIsListening(true);
      setVoiceStep(0);
    }
  };

  return (
    <section id="startup" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-page relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-accent-primary uppercase tracking-widest block mb-2">
            04 / Startup & Entrepreneurship
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-heading tracking-tight">
            Voice-Controlled AI Assistant
          </h2>
          <div className="mt-4 w-full h-[3px] rounded-full bg-gradient-to-r from-accent-primary via-accent-primary/30 to-transparent shadow-[0_0_10px_rgba(134,239,172,0.25)]" />
          <p className="text-sm sm:text-base text-text-muted mt-3 max-w-2xl">
            Engineered by Arghya's team for the prestigious Hult Prize entrepreneurship event, leveraging Python and Google's Gemini API for multimodal voice intelligence and system automation.
          </p>
        </div>

        {/* Startup Card */}
        {startupProject && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl p-6 sm:p-10 relative overflow-hidden group hover:border-accent-primary/40 transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_35px_rgba(134,239,172,0.18)]"
          >
            {/* Top decorative gradient line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-deep" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Details */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  {/* Badge */}
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface-elevated border border-accent-primary/30 text-accent-primary font-mono text-xs font-medium">
                      <Rocket className="w-3.5 h-3.5" />
                      <span>Hult Prize Project</span>
                    </span>
                    <span className="px-3 py-1 rounded-md bg-surface border border-subtle text-text-muted font-mono text-xs">
                      Team Venture • Desktop Automation
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-text-heading group-hover:text-accent-soft transition-colors leading-tight mb-3">
                    {startupProject.title}
                  </h3>

                  <p className="text-sm sm:text-base text-text-body leading-relaxed mb-6">
                    {startupProject.description}
                  </p>

                  {/* 3 Core Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    <div className="p-3.5 rounded-xl bg-surface-elevated/70 border border-subtle flex flex-col">
                      <Monitor className="w-4 h-4 text-accent-primary mb-1.5" />
                      <span className="text-xs font-bold text-text-heading font-heading">
                        PC Control
                      </span>
                      <span className="text-[11px] text-text-muted mt-0.5">
                        Opens apps & browser URLs hands-free via voice commands.
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-surface-elevated/70 border border-subtle flex flex-col">
                      <Sparkles className="w-4 h-4 text-accent-secondary mb-1.5" />
                      <span className="text-xs font-bold text-text-heading font-heading">
                        Gemini API
                      </span>
                      <span className="text-[11px] text-text-muted mt-0.5">
                        Integrated Gemini API for natural conversation & QA.
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-surface-elevated/70 border border-subtle flex flex-col">
                      <Volume2 className="w-4 h-4 text-accent-soft mb-1.5" />
                      <span className="text-xs font-bold text-text-heading font-heading">
                        Interactive Speech
                      </span>
                      <span className="text-[11px] text-text-muted mt-0.5">
                        Speaks and explains answers to users in an interactive manner.
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {startupProject.tags.map((tag) => (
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
                    onClick={() => onOpenModal(startupProject)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-heading font-semibold text-xs text-page bg-gradient-to-r from-accent-soft via-accent-primary to-accent-deep shadow-[0_0_20px_rgba(134,239,172,0.3)] hover:shadow-[0_0_28px_rgba(134,239,172,0.45)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Info className="w-4 h-4" />
                    <span>View Project Breakdown</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Interactive Voice Intelligence Assistant Interface */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center">
                <div className="w-full p-6 sm:p-8 rounded-2xl bg-surface border border-accent-primary/25 shadow-inner flex flex-col items-center text-center relative overflow-hidden">
                  {/* Status Indicator Pill */}
                  <div className="mb-4">
                    {isListening ? (
                      <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-primary/20 border border-accent-primary text-xs font-mono font-medium text-accent-soft animate-pulse">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-primary" />
                        </span>
                        {voiceStages[voiceStep].status}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-elevated border border-subtle text-xs font-mono text-accent-secondary">
                        <Sparkles className="w-3.5 h-3.5 text-accent-primary" />
                        Voice AI Assistant Ready
                      </span>
                    )}
                  </div>

                  {/* Central Mic Button with interactive clicking & animated sonar ripple */}
                  <div className="relative mb-5">
                    <button
                      type="button"
                      onClick={toggleListening}
                      title={isListening ? "Click to stop listening" : "Click to speak with AI Assistant"}
                      aria-label="Toggle voice listening assistant"
                      className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-primary focus:ring-offset-2 focus:ring-offset-page ${
                        isListening
                          ? 'bg-accent-primary text-page border-2 border-accent-soft shadow-[0_0_40px_rgba(134,239,172,0.85)] scale-105'
                          : 'bg-surface-elevated text-accent-primary border-2 border-accent-primary/60 hover:border-accent-primary shadow-[0_0_25px_rgba(134,239,172,0.25)] hover:shadow-[0_0_35px_rgba(134,239,172,0.45)] hover:scale-105 active:scale-95 cursor-pointer'
                      }`}
                    >
                      {isListening ? (
                        <Mic className="w-9 h-9 animate-pulse text-page" />
                      ) : (
                        <Mic className="w-9 h-9" />
                      )}
                    </button>

                    {/* Sonar wave rings when listening */}
                    {isListening && (
                      <>
                        <div className="absolute -inset-3 rounded-full border-2 border-accent-primary/50 animate-ping pointer-events-none" />
                        <div className="absolute -inset-6 rounded-full border border-accent-primary/30 animate-pulse pointer-events-none" />
                      </>
                    )}
                  </div>

                  <span className="text-[11px] font-mono text-text-muted block mb-3">
                    {isListening ? "Listening... (Click mic to stop)" : "Click microphone to interact"}
                  </span>

                  {/* Sound Wave Animation Container */}
                  <div className={`flex items-center justify-center gap-1.5 h-12 mb-4 px-4 py-2 rounded-xl border w-full max-w-xs transition-colors duration-300 ${
                    isListening ? 'bg-surface-elevated border-accent-primary/50 shadow-glow-sm' : 'bg-surface-elevated/70 border-subtle'
                  }`}>
                    {[1, 2, 3, 4, 5, 2, 4, 1, 3, 5, 2, 4].map((wave, idx) => (
                      <span
                        key={idx}
                        className={`w-1 rounded-full transition-all duration-300 ${
                          isListening
                            ? `bg-accent-primary animate-wave-${wave} h-8`
                            : 'bg-accent-secondary/50 animate-wave-' + wave + ' h-3 opacity-60'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Speech & Response Bubble */}
                  <div className="w-full max-w-sm rounded-xl p-3.5 bg-surface-elevated/90 border border-accent-primary/20 text-center min-h-[84px] flex flex-col justify-center shadow-inner">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={isListening ? voiceStep : 'idle'}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="text-sm font-semibold font-heading text-text-heading">
                          {isListening ? voiceStages[voiceStep].speech : "Hi, how can I help you?"}
                        </p>
                        <p className="text-[11px] font-mono text-accent-secondary mt-1">
                          {isListening
                            ? voiceStages[voiceStep].action
                            : '"Open Google Chrome" • "Explain quantum computing" • "Analyze notes"'}
                        </p>
                      </motion.div>
                    </AnimatePresence>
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
