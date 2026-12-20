import type { ReactNode } from 'react';
import { cx } from '@/lib/cx';

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  'aria-labelledby'?: string;
};

export function Section({ children, className, id, 'aria-labelledby': labelledBy }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx('py-16 sm:py-20 lg:py-24', className)}>
      {children}
    </section>
  );
}
