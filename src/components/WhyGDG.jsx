import { motion } from 'framer-motion';
import { BookOpen, Code2, Users, HeartHandshake, Sparkles, CheckCircle2 } from 'lucide-react';
import { whyGDG } from '../data';

const pillarIcons = {
  BookOpen,
  Code2,
  Users,
};

export default function WhyGDG() {
  return (
    <section id="why-gdg" className="py-24 px-4 sm:px-6 lg:px-8 bg-page relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-14">
          <span className="text-xs font-mono text-accent-primary uppercase tracking-widest block mb-2">
            07 / Community Alignment
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-heading tracking-tight">
            Why GDG On Campus HITK?
          </h2>
          <div className="mt-4 w-full h-[3px] rounded-full bg-gradient-to-r from-accent-primary via-accent-primary/30 to-transparent shadow-[0_0_10px_rgba(134,239,172,0.25)]" />
          <p className="text-sm sm:text-base text-text-muted mt-3 max-w-xl">
            My personal motivation, vision for symbiosis, and commitment to growing with the Heritage developer ecosystem.
          </p>
        </div>

        {/* Highlighted Large Card with Soft Gradient Border */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl p-[1px] bg-gradient-to-br from-accent-primary/40 via-accent-secondary/25 to-accent-primary/25 border border-accent-primary/20 shadow-[0_0_40px_rgba(134,239,172,0.12)]"
        >
          <div className="rounded-3xl bg-surface/90 backdrop-blur-xl p-6 sm:p-10 relative overflow-hidden">
            {/* Background Ambient Glow */}
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-accent-primary/5 rounded-full blur-3xl pointer-events-none" />

            {/* Arghya's Quote Banner */}
            <div className="mb-10 p-6 rounded-2xl bg-surface-elevated/70 border border-accent-primary/20 relative">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent-primary/10 border border-accent-primary/30 flex items-center justify-center text-accent-primary shrink-0 mt-0.5">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-accent-primary uppercase tracking-wider block mb-1">
                    Candidacy Statement & Objective
                  </span>
                  <blockquote className="text-base sm:text-lg text-text-heading font-medium leading-relaxed italic">
                    "{whyGDG.quote}"
                  </blockquote>
                </div>
              </div>
            </div>

            {/* 3 Pillars Grid: Learn, Build, Contribute */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {whyGDG.pillars.map((pillar, index) => {
                const IconComponent = pillarIcons[pillar.icon] || Sparkles;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    className="p-6 rounded-2xl bg-surface border border-subtle hover:border-accent-primary/40 hover:bg-surface-elevated transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                  >
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-subtle flex items-center justify-center text-accent-primary mb-4 group-hover:border-accent-primary/40 group-hover:shadow-glow-sm transition-all">
                        <IconComponent className="w-6 h-6" />
                      </div>

                      <span className="text-[11px] font-mono text-accent-secondary uppercase tracking-wider block mb-1">
                        Pillar 0{index + 1}
                      </span>

                      <h3 className="font-heading font-bold text-xl text-text-heading group-hover:text-accent-soft transition-colors mb-3">
                        {pillar.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-subtle flex items-center gap-1.5 text-xs font-mono text-accent-primary">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Committed Goal</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
