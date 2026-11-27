import { motion } from 'framer-motion';
import { Trophy, Award, Bot, Users, CheckCircle, Flame, ArrowUpRight } from 'lucide-react';
import { hackathons, coCurricular, memberships } from '../data';

export default function Achievements() {
  return (
    <section id="achievements" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-page-alt relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-accent-primary uppercase tracking-widest block mb-2">
            06 / Achievements & Activities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-heading tracking-tight">
            Hackathons, Robotics & Community
          </h2>
          <div className="mt-4 w-full h-[3px] rounded-full bg-gradient-to-r from-accent-primary via-accent-primary/30 to-transparent shadow-[0_0_10px_rgba(134,239,172,0.25)]" />
          <p className="text-sm sm:text-base text-text-muted mt-3 max-w-xl">
            Active involvement across national hackathons, hardware robotics competitions, and premier engineering communities.
          </p>
        </div>

        {/* Part 1: Hackathons Grid */}
        <div className="mb-16">
          <div className="flex items-center gap-2.5 mb-6">
            <Trophy className="w-5 h-5 text-accent-primary" />
            <h3 className="font-heading font-bold text-xl text-text-heading">
              Hackathons & Prototyping Sprints
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {hackathons.map((hack, index) => (
              <motion.div
                key={hack.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`glass-panel rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 ${
                  hack.isFinalist
                    ? 'border-accent-primary/40 bg-surface-elevated/90 shadow-[0_0_20px_rgba(134,239,172,0.12)]'
                    : 'hover:border-accent-primary/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-text-muted">
                      {hack.venue}
                    </span>

                    {hack.isFinalist ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold text-page bg-accent-primary shadow-[0_0_10px_rgba(134,239,172,0.4)]">
                        <Flame className="w-3 h-3 fill-page text-page" />
                        <span>Finalist</span>
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-accent-secondary px-2 py-0.5 rounded bg-surface border border-subtle">
                        {hack.role}
                      </span>
                    )}
                  </div>

                  <h4 className="font-heading font-bold text-base text-text-heading group-hover:text-accent-soft transition-colors mb-2 leading-snug">
                    {hack.title}
                  </h4>

                  <p className="text-xs text-text-muted leading-relaxed">
                    {hack.highlight}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-subtle flex items-center justify-between text-[11px] font-mono text-accent-secondary">
                  <span>Status: Verified</span>
                  <CheckCircle className="w-3.5 h-3.5 text-accent-primary" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part 2: Split Co-curricular Robotics & Memberships */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Co-curricular Robotics */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-6">
              <Bot className="w-5 h-5 text-accent-primary" />
              <h3 className="font-heading font-bold text-xl text-text-heading">
                Co-curricular & Robotics
              </h3>
            </div>

            <div className="space-y-4">
              {coCurricular.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-panel rounded-2xl p-5 sm:p-6 hover:border-accent-primary/40 hover:bg-surface-elevated/80 transition-all duration-300"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-medium text-accent-secondary">
                      {item.event}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-elevated border border-accent-primary/30 text-accent-primary">
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="text-base font-bold font-heading text-text-heading mb-2">
                    {item.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Community Memberships */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-6">
              <Users className="w-5 h-5 text-accent-primary" />
              <h3 className="font-heading font-bold text-xl text-text-heading">
                Technical Community Memberships
              </h3>
            </div>

            <div className="space-y-4">
              {memberships.map((mem, index) => (
                <motion.div
                  key={mem.organization}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-panel rounded-2xl p-5 hover:border-accent-primary/40 hover:bg-surface-elevated/80 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-accent-primary">
                      Community
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface border border-subtle text-accent-secondary">
                      {mem.role}
                    </span>
                  </div>

                  <h4 className="text-base font-bold font-heading text-text-heading mb-1.5">
                    {mem.organization}
                  </h4>

                  <p className="text-xs text-text-muted leading-relaxed">
                    {mem.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
