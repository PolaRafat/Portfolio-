type EmptyStateProps = {
  title: string;
  description: string;
};

/**
 * Honest placeholder used while a section has no real content yet.
 * It never renders invented achievements, metrics or contact details.
 */
export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="mt-10 rounded-lg border border-dashed border-border bg-surface/40 px-6 py-10 text-center">
      <p className="text-small font-medium text-foreground">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-small text-muted">{description}</p>
    </div>
  );
}
