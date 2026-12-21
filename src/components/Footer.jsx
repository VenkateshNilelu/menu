import { Link } from 'react-router-dom';

export default function Footer({ brand, variant = 'home' }) {
  const isHome = variant === 'home';

  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface mt-14 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary border border-accent flex items-center justify-center font-headline text-title-md">
              {brand.emblem_short}
            </span>
            <div>
              <p className="font-headline text-title-lg text-light-inverse-on-surface">{brand.restaurant_name}</p>
              <p className="font-body text-body-sm text-accent">{brand.tagline}</p>
            </div>
          </div>
          <p className="font-body text-body-sm text-light-inverse-on-surface/80 max-w-xs">
            {isHome ? `${brand.address} · ${brand.phone}` : brand.address}
          </p>
        </div>

        {isHome ? (
          <div className="flex flex-col gap-2">
            <h3 className="font-title text-title-sm text-accent uppercase tracking-wider">Explore</h3>
            <div className="grid grid-cols-2 gap-2 font-body text-body-sm">
              <Link to="/" className="hover:text-accent">Digital Menu</Link>
              <Link to="/combos" className="hover:text-accent">Combos &amp; Thalis</Link>
              <Link to="/offers" className="hover:text-accent">Special Offers</Link>
              <Link to="/gallery" className="hover:text-accent">Gallery</Link>
              <Link to="/about" className="hover:text-accent">About Us</Link>
              <Link to="/contact" className="hover:text-accent">Contact &amp; Map</Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 font-body text-body-sm">
            <Link to="/" className="hover:text-accent">Digital Menu</Link>
            <Link to="/combos" className="hover:text-accent">Combos &amp; Thalis</Link>
            <Link to="/offers" className="hover:text-accent">Special Offers</Link>
            <Link to="/gallery" className="hover:text-accent">Gallery</Link>
            <Link to="/about" className="hover:text-accent">About Us</Link>
            <Link to="/contact" className="hover:text-accent">Contact &amp; Map</Link>
          </div>
        )}

        {isHome ? (
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-sm text-accent uppercase tracking-wider">Connect With Us</h3>
            <div className="flex items-center gap-2.5 md:hidden">
              <a
                href={brand.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-light-inverse-on-surface/30 flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">photo_camera</span>
              </a>
              <a
                href={brand.whatsapp_short_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-light-inverse-on-surface/30 flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">chat</span>
              </a>
              <a
                href={brand.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps"
                className="w-9 h-9 rounded-full border border-light-inverse-on-surface/30 flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">location_on</span>
              </a>
              <a
                href={brand.reviews_url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Reviews"
                className="w-9 h-9 rounded-full border border-light-inverse-on-surface/30 flex items-center justify-center hover:bg-accent hover:text-on-accent transition-colors"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">star</span>
              </a>
            </div>
            <p className="font-body text-body-sm text-light-inverse-on-surface/70">{brand.copyright}</p>
          </div>
        ) : (
          <p className="font-body text-body-sm text-light-inverse-on-surface/70">{brand.copyright}</p>
        )}
      </div>
    </footer>
  );
}
