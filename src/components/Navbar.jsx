import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Menu', to: '/' },
  { label: 'Combos', to: '/combos' },
  { label: 'Offers', to: '/offers' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar({ brand }) {
  const { pathname } = useLocation();

  return (
    <header className="hidden md:block bg-light-surface-bright border-b border-light-outline-variant/50 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center border-2 border-accent font-headline text-title-md">
            {brand.nav_emblem_short}
          </span>
          <span data-design-text-token="title-md" className="font-headline text-title-md text-light-primary tracking-wide">
            {brand.restaurant_name}
          </span>
        </Link>
        <nav aria-label="Primary Navigation" className="flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                data-design-text-token="label-lg"
                className={
                  active
                    ? 'font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1'
                    : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
