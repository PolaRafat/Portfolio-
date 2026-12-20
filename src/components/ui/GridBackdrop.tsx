import { cx } from '@/lib/cx';

/**
 * Decorative technical backdrop: a faint grid, a slow spotlight and a few
 * crosshair marks. Purely presentational, hidden from assistive technology.
 */
export function GridBackdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cx('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div className="backdrop-grid absolute inset-0" />
      <div className="spotlight absolute -top-40 start-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full rtl:translate-x-1/2" />
      <div className="absolute inset-x-0 top-24 hidden justify-between px-10 text-border-strong sm:flex">
        <span className="text-sm">+</span>
        <span className="text-sm">+</span>
      </div>
      <div className="absolute inset-x-0 bottom-16 hidden justify-between px-10 text-border-strong sm:flex">
        <span className="text-sm">+</span>
        <span className="text-sm">+</span>
      </div>
    </div>
  );
}
