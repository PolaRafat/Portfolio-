'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

type CardProps = {
  children: ReactNode;
  href?: string;
  className?: string;
};

const surfaceClasses =
  'group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface/70 p-6 transition-colors duration-300 hover:border-border-strong hover:bg-surface';

/**
 * Bento card. Renders as a link when `href` is set and lifts slightly on hover
 * (the lift is dropped for visitors who prefer reduced motion).
 */
export function Card({ children, href, className }: CardProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!href) {
    return <div className={cx(surfaceClasses, className)}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cx('h-full', className)}
    >
      <Link href={href} className={surfaceClasses}>
        {children}
      </Link>
    </motion.div>
  );
}
