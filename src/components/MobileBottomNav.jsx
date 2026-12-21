import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function MobileBottomNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const activeKey =
    pathname === '/'
      ? 'home'
      : pathname === '/combos'
        ? 'menu'
        : pathname === '/offers'
          ? 'offers'
          : pathname === '/gallery'
            ? 'gallery'
            : pathname === '/contact'
              ? 'contact'
              : '';

  const handleMenuClick = (e) => {
    if (pathname === '/') {
      e.preventDefault();
      const el = document.getElementById('menu-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      e.preventDefault();
      navigate('/#menu-section');
    }
  };

  const items = [
    { key: 'home', label: 'Home', icon: 'home', to: '/' },
    { key: 'menu', label: 'Menu', icon: 'restaurant_menu', to: '/#menu-section', onClick: handleMenuClick },
    { key: 'offers', label: 'Offers', icon: 'local_offer', to: '/offers' },
    { key: 'gallery', label: 'Gallery', icon: 'photo_library', to: '/gallery' },
    { key: 'contact', label: 'Contact', icon: 'call', to: '/contact' },
  ];

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest border-t border-light-outline-variant/60 shadow-lg"
    >
      <div className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const isActive = activeKey === item.key;
          return (
            <Link
              key={item.key}
              to={item.to}
              onClick={item.onClick}
              className={`flex flex-col items-center justify-center gap-0.5 ${
                isActive ? 'text-light-primary' : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-md"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span data-design-text-token="label-sm" className="font-label text-label-sm">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
