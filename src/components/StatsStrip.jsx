import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { stats } from '../data';
import { Trophy, Award, GraduationCap, Users } from 'lucide-react';

const statIcons = [Trophy, Award, GraduationCap, Users];

function CountUpItem({ item, index }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const IconComponent = statIcons[index % statIcons.length];

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    const duration = 1600; // 1.6s
    const targetValue = item.value;
    const isDecimal = Boolean(item.decimals);

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = easeProgress * targetValue;

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(targetValue);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, item.value, item.decimals]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:border-accent-primary/40 hover:bg-surface-elevated/90 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Corner decorative light */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-accent-primary/5 rounded-full blur-xl group-hover:bg-accent-primary/10 transition-all" />

      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-surface-elevated border border-subtle flex items-center justify-center text-accent-primary group-hover:border-accent-primary/40 group-hover:shadow-glow-sm transition-all">
          <IconComponent className="w-5 h-5" />
        </div>
        <span className="text-[11px] font-mono text-accent-secondary/70 uppercase tracking-wider">
          Stat 0{index + 1}
        </span>
      </div>

      <div className="flex items-baseline gap-1 mb-1.5">
        <span className="text-3xl sm:text-4xl font-extrabold font-heading text-text-heading tracking-tight">
          {item.decimals ? count.toFixed(1) : Math.floor(count)}
        </span>
        {item.suffix && (
          <span className="text-2xl font-bold font-heading text-accent-primary">
            {item.suffix}
          </span>
        )}
      </div>

      <h3 className="text-sm font-semibold text-accent-soft mb-1">
        {item.label}
      </h3>
      <p className="text-xs text-text-muted leading-relaxed">
        {item.desc}
      </p>
    </motion.div>
  );
}

export default function StatsStrip() {
  return (
    <section id="stats" className="relative py-12 px-4 sm:px-6 lg:px-8 bg-page">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((item, index) => (
            <CountUpItem key={item.label} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
