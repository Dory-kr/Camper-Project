'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const isCatalog = pathname.startsWith('/catalog');

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="logo">
          Travel<span>Trucks</span>
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href="/" className={pathname === '/' ? 'nav__link nav__link--active' : 'nav__link'}>
            Home
          </Link>
          <Link href="/catalog" className={isCatalog ? 'nav__link nav__link--active' : 'nav__link'}>
            Catalog
          </Link>
        </nav>
      </div>
    </header>
  );
}