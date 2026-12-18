import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.6)] origin-left z-[60] pointer-events-none"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
