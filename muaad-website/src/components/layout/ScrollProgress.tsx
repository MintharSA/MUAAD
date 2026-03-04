'use client';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 inset-x-0 h-[2px] origin-right z-[100]"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--color-bronze-600), var(--color-accent))',
      }}
    />
  );
}
