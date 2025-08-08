'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function CustomLink({ href, children, className, activeClassName, ...props }) {
  const pathname = usePathname();

  // Extract country and lang from pathname: expected format /country/lang/...
  const segments = pathname?.split('/').filter(Boolean) || [];
  const country = segments[0] || 'uk'; // fallback default
  const lang = segments[1] || 'en'; // fallback default

  // Normalize href (remove leading slash)
  const normalizedHref = href.startsWith('/') ? href.slice(1) : href;

  // Construct full path
  const fullHref = `/${country}/${lang}/${normalizedHref}`.replace(/\/+/g, '/');

  // Determine active status
  const isActive = pathname === fullHref || pathname.startsWith(fullHref + '/');

  return (
    <Link
      href={fullHref}
      className={`${className || ''} ${isActive ? activeClassName || '' : ''}`.trim()}
      {...props}
    >
      {children}
    </Link>
  );
}
