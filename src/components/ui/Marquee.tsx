import { cx } from '@/lib/cx';

type MarqueeProps = {
  items: readonly string[];
  className?: string;
};

function Track({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="whitespace-nowrap px-5 text-small text-muted">{item}</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-border-strong" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Continuously scrolling strip. The list is rendered twice so the loop is
 * seamless; the duplicate is hidden from assistive technology. Motion pauses on
 * hover or focus, reverses in RTL, and is disabled for reduced motion (the list
 * then wraps into a static row).
 */
export function Marquee({ items, className }: MarqueeProps) {
  return (
    <div dir="ltr" className={cx('marquee overflow-hidden', className)}>
      <div className="marquee-track flex w-max items-center">
        <Track items={items} />
        <div aria-hidden className="marquee-copy flex">
          <Track items={items} />
        </div>
      </div>
    </div>
  );
}
