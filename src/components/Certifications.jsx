import { motion } from 'framer-motion';
import { Award, CheckCircle2, Clock, ExternalLink } from 'lucide-react';
import { certifications } from '../data';

export default function Certifications() {
  return (
    <section id="certifications" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-page relative">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Sub-Header */}
        <div className="mb-8 sm:mb-10">
          <span className="text-xs font-mono text-accent-primary uppercase tracking-widest block mb-2">
            Certifications & Continuous Learning
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-text-heading tracking-tight">
            Industry & Professional Credentials
          </h2>
          <div className="mt-4 w-full h-[3px] rounded-full bg-gradient-to-r from-accent-primary via-accent-primary/30 to-transparent shadow-[0_0_10px_rgba(134,239,172,0.25)]" />
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel rounded-2xl p-5 hover:border-accent-primary/40 hover:bg-surface-elevated/90 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                {/* Status Chip */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono font-medium text-text-muted">
                    {cert.issuer}
                  </span>

                  {cert.isCompleted ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium text-page bg-accent-primary shadow-[0_0_10px_rgba(134,239,172,0.4)]">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium text-accent-soft bg-surface-elevated border border-accent-primary/40">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-primary opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-primary" />
                      </span>
                      <span>In Progress</span>
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-base text-text-heading group-hover:text-accent-soft transition-colors mb-2 leading-snug">
                  {cert.title}
                </h3>

                {/* Skills covered */}
                <p className="text-xs text-text-muted leading-relaxed mb-4">
                  {cert.skillsCovered}
                </p>
              </div>

              {/* Link / Verification */}
              <div className="pt-3 border-t border-subtle flex items-center justify-between">
                <span className="text-[11px] font-mono text-text-muted">
                  Credential
                </span>
                <a
                  href={cert.credentialUrl}
                  title="Credential URL (Placeholder: Add URL in src/data.js)"
                  className="inline-flex items-center gap-1 text-xs font-mono text-accent-secondary hover:text-accent-primary transition-colors"
                >
                  <span>{cert.credentialUrl === '#' ? 'Verify (Placeholder)' : 'Verify'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
