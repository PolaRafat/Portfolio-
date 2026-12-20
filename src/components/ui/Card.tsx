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

const baseClasses = 'relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-border p-6';
const staticClasses = cx(baseClasses, 'bg-surface/70');
const interactiveClasses = cx(
  baseClasses,
  'group bg-surface/70 transition-colors duration-300 hover:border-border-strong hover:bg-surface',
);

/**
 * Bento card. With `href` it is a link that lifts slightly on hover; without one
 * it is a plain content panel, used when the card holds a paragraph and carries
 * its own explicit link. The lift is dropped for reduced-motion visitors.
 */
export function Card({ children, href, className }: CardProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!href) {
    return <div className={cx(staticClasses, className)}>{children}</div>;
  }

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cx('h-full', className)}
    >
      <Link href={href} className={interactiveClasses}>
        {children}
      </Link>
    </motion.div>
  );
}
