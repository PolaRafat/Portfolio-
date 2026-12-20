export type ClassValue = string | false | null | undefined;

/** Joins the truthy class names. Keeps a dependency out of the bundle. */
export function cx(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ');
}
