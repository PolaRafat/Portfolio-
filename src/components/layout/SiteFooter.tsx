import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { localeHref, navItems } from '@/lib/navigation';

type SiteFooterProps = {
  locale: Locale;
  dict: Dictionary;
};

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-small text-muted">
          &copy; {year} {dict.meta.name} &middot; {dict.footer.rights}
        </p>

        <nav aria-label={dict.nav.label}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={localeHref(locale, item.path)}
                  className="rounded-sm text-small text-muted transition-colors hover:text-foreground"
                >
                  {dict.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
