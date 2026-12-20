export type NavKey = 'home' | 'about' | 'skills' | 'experience' | 'services' | 'contact';

export type NavItem = {
  key: NavKey;
  /** Path segment relative to the locale root, e.g. `/about`. */
  path: string;
};

export const navItems: readonly NavItem[] = [
  { key: 'home', path: '' },
  { key: 'about', path: '/about' },
  { key: 'skills', path: '/skills' },
  { key: 'experience', path: '/experience' },
  { key: 'services', path: '/services' },
  { key: 'contact', path: '/contact' },
];

export function localeHref(locale: string, path: string): string {
  return `/${locale}${path}`;
}

export function isActivePath(pathname: string, locale: string, path: string): boolean {
  const href = localeHref(locale, path);
  if (path === '') return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
