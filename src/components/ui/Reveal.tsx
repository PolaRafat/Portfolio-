'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  /** Seconds of delay, used to stagger siblings. */
  delay?: number;
  /** Distance travelled on the way in, in pixels. */
  distance?: number;
  className?: string;
};

/**
 * Reveals its children once, when they scroll into view. Motion is skipped
 * entirely when the visitor asks for reduced motion.
 */
export function Reveal({ children, delay = 0, distance = 18, className }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
