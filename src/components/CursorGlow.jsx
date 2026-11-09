import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);

  // Smooth springs for cursor follow
  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const mouseX = useSpring(-200, springConfig);
  const mouseY = useSpring(-200, springConfig);

  useEffect(() => {
    // Only enable on non-touch devices with fine pointers
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isFinePointer && !prefersReducedMotion) {
      setEnabled(true);

      const handleMouseMove = (e) => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      style={{
        x: mouseX,
        y: mouseY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      className="fixed top-0 left-0 w-[450px] h-[450px] rounded-full pointer-events-none z-30 transition-opacity duration-300"
      aria-hidden="true"
    >
      <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,rgba(134,239,172,0.06)_0%,rgba(134,239,172,0.02)_40%,transparent_70%)]" />
    </motion.div>
  );
}
