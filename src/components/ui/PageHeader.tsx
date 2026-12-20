import { cx } from '@/lib/cx';

type PageHeaderProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function PageHeader({ id, eyebrow, title, description, className }: PageHeaderProps) {
  return (
    <div className={cx('max-w-prose', className)}>
      {eyebrow ? <p className="text-eyebrow uppercase text-muted">{eyebrow}</p> : null}
      <h1 id={id} className="mt-3 text-h1 font-semibold text-foreground">
        {title}
      </h1>
      {description ? <p className="mt-4 text-body text-muted">{description}</p> : null}
    </div>
  );
}
