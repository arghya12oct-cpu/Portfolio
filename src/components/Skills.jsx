import { motion } from 'framer-motion';
import { Code2, Database, Cpu, Sparkles, Check } from 'lucide-react';
import { skillsCategories } from '../data';

const iconMap = {
  Code2,
  Database,
  Cpu,
  Sparkles,
};

export default function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-page-alt relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-accent-primary uppercase tracking-widest block mb-2">
            05 / Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-heading tracking-tight">
            Core Competencies & Toolset
          </h2>
          <div className="mt-4 w-full h-[3px] rounded-full bg-gradient-to-r from-accent-primary via-accent-primary/30 to-transparent shadow-[0_0_10px_rgba(134,239,172,0.25)]" />
          <p className="text-sm sm:text-base text-text-muted mt-3 max-w-xl">
            Technical foundation developed through rigorous coursework, hackathon prototyping, and hands-on project engineering.
          </p>
        </div>

        {/* 4 Categorized Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsCategories.map((category, catIndex) => {
            const IconComponent = iconMap[category.icon] || Code2;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                className="glass-panel rounded-2xl p-6 sm:p-8 hover:border-accent-primary/40 hover:bg-surface-elevated/80 transition-all duration-300 group hover:-translate-y-1"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-subtle">
                  <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-subtle flex items-center justify-center text-accent-primary group-hover:border-accent-primary/40 group-hover:shadow-glow-sm transition-all">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-text-heading group-hover:text-accent-soft transition-colors">
                      {category.title}
                    </h3>
                    <span className="text-[11px] font-mono text-text-muted">
                      {category.skills.length} Competencies
                    </span>
                  </div>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, sIndex) => (
                    <div
                      key={sIndex}
                      className="p-3 rounded-xl bg-surface/60 border border-subtle hover:border-accent-primary/30 transition-all"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shadow-[0_0_6px_#86EFAC]" />
                          <span className="text-sm font-semibold text-text-heading font-heading">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-surface-elevated text-accent-secondary border border-subtle">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-text-muted pl-3.5">
                        {skill.note}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
