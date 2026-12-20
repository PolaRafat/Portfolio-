import { notFound } from 'next/navigation';

/**
 * Unknown paths inside a locale segment fall through to the localized 404
 * (`src/app/[locale]/not-found.tsx`) instead of Next's built-in page.
 */
export default function CatchAllPage() {
  notFound();
}
