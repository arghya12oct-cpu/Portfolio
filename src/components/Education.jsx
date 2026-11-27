import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen, CheckCircle, TrendingUp, Sparkles } from 'lucide-react';
import { educationList } from '../data';

export default function Education() {
  const currentDegree = educationList.find(e => e.isCurrent);
  const pastEducation = educationList.filter(e => !e.isCurrent);

  return (
    <section id="education" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-page relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-accent-primary uppercase tracking-widest block mb-2 font-semibold">
            02 / Academic Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-heading tracking-tight">
            Academic Background & Semester Grades
          </h2>
          <div className="mt-4 w-full h-[3px] rounded-full bg-gradient-to-r from-accent-primary via-accent-primary/30 to-transparent shadow-[0_0_10px_rgba(134,239,172,0.25)]" />
          <p className="text-sm sm:text-base text-text-muted mt-3 max-w-2xl leading-relaxed">
            Consistently disciplined academic trajectory with proven high distinction across undergraduate engineering and foundational schooling.
          </p>
        </div>

        {/* Featured Card: B.Tech at HITK with Detailed SGPA & Grades Scorecard */}
        {currentDegree && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12 relative rounded-3xl p-[1px] bg-gradient-to-br from-accent-primary/40 via-accent-secondary/25 to-accent-primary/25 border border-accent-primary/20 shadow-[0_15px_40px_rgba(0,0,0,0.5),0_0_25px_rgba(134,239,172,0.1)]"
          >
            <div className="rounded-3xl bg-surface/95 backdrop-blur-xl p-6 sm:p-10 relative overflow-hidden">
              {/* Background ambient lighting */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-accent-primary/5 rounded-full blur-3xl pointer-events-none" />

              {/* Institution Header */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-subtle mb-8">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="px-3 py-1 rounded-md text-xs font-mono font-medium text-page bg-accent-primary shadow-[0_0_12px_rgba(134,239,172,0.4)]">
                      {currentDegree.duration}
                    </span>
                    <span className="px-3 py-1 rounded-md text-xs font-mono text-accent-secondary bg-surface-elevated border border-subtle">
                      Undergraduate
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-text-heading">
                    {currentDegree.degree}
                  </h3>
                  <p className="text-sm sm:text-base text-accent-secondary font-medium mt-1">
                    {currentDegree.institution}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-3">
                  <div className="px-4 py-2 rounded-xl bg-surface-elevated border border-accent-primary/30 flex items-center gap-2.5">
                    <Award className="w-5 h-5 text-accent-primary" />
                    <div>
                      <span className="text-[10px] font-mono text-text-muted uppercase block leading-none">
                        Standing
                      </span>
                      <span className="text-sm font-heading font-bold text-accent-soft">
                        {currentDegree.gradeHighlight}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* High-Impact Semester Grades Showcase */}
              <div className="mb-8">
                <span className="text-xs font-mono font-semibold text-text-heading uppercase tracking-wider block mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-accent-primary" />
                  <span>Verified Semester Performance Metrics</span>
                </span>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {currentDegree.academicMetrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-5 rounded-2xl bg-surface-elevated border border-subtle hover:border-accent-primary/40 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-mono text-text-muted">
                            {metric.label}
                          </span>
                          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-surface border border-accent-primary/25 text-accent-primary">
                            {metric.tag}
                          </span>
                        </div>

                        <div className="flex items-baseline gap-1.5 mb-2">
                          <span className="text-2xl sm:text-3xl font-extrabold font-heading text-text-heading tracking-tight leading-tight">
                            {metric.value}
                          </span>
                          {metric.scale && (
                            <span className="text-sm font-mono text-accent-secondary font-medium shrink-0">
                              {metric.scale}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-text-muted leading-relaxed mt-2 pt-2 border-t border-subtle/50">
                        {metric.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Bar & Academic Integrity */}
              <div className="p-4 sm:p-5 rounded-2xl bg-surface border border-subtle mb-6">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-text-muted">Equivalent Performance Benchmark</span>
                  <span className="text-accent-primary font-bold">
                    {currentDegree.percentage}% (SGPA 9.2 Equivalent)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-elevated border border-subtle overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${currentDegree.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-accent-primary to-accent-deep shadow-[0_0_12px_rgba(134,239,172,0.6)]"
                  />
                </div>
              </div>

              {/* Academic Highlights */}
              <div className="space-y-2.5 pt-2">
                {currentDegree.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-text-body">
                    <CheckCircle className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Foundational Secondary & Higher Secondary Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pastEducation.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel rounded-2xl p-6 sm:p-7 hover:border-accent-primary/40 hover:bg-surface-elevated/80 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-text-muted">
                    {edu.degree}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold text-accent-soft bg-surface border border-accent-primary/30">
                    {edu.gradeHighlight}
                  </span>
                </div>

                <h4 className="text-lg font-bold font-heading text-text-heading mb-1">
                  {edu.institution}
                </h4>

                <div className="my-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-text-muted mb-1.5">
                    <span>Performance</span>
                    <span className="text-accent-primary font-semibold">{edu.percentage}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-surface border border-subtle overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${edu.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-accent-primary to-accent-deep"
                    />
                  </div>
                </div>

                <div className="space-y-2 mt-4 pt-3 border-t border-subtle">
                  {edu.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-text-muted">
                      <CheckCircle className="w-3.5 h-3.5 text-accent-secondary shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
