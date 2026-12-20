import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cx } from '@/lib/cx';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md';

type StyleOptions = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-sm font-medium transition-colors duration-200 ease-smooth disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-foreground hover:bg-accent/90',
  secondary: 'border border-border-strong bg-surface text-foreground hover:border-muted/60 hover:bg-surface-raised',
  ghost: 'text-muted hover:text-foreground',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3 text-small',
  md: 'h-11 px-5 text-small',
};

export function buttonStyles({ variant = 'primary', size = 'md', className }: StyleOptions = {}): string {
  return cx(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = ComponentProps<typeof Link> & StyleOptions & { children: ReactNode };

export function ButtonLink({ variant, size, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link {...props} className={buttonStyles({ variant, size, className })}>
      {children}
    </Link>
  );
}

type ButtonProps = ComponentProps<'button'> & StyleOptions;

export function Button({ variant, size, className, children, ...props }: ButtonProps) {
  return (
    <button {...props} className={buttonStyles({ variant, size, className })}>
      {children}
    </button>
  );
}
