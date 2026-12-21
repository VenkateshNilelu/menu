import { useEffect } from 'react';
import Footer from '../components/Footer';
import { defaultBrand, useMenuResource } from '../hooks/useMenuData';
import { getBrandSettings } from '../services/menuService';

export default function ContactPage() {
  const { data: brand } = useMenuResource(() => defaultBrand, getBrandSettings, 'brand_settings');

  useEffect(() => {
    document.title = 'Contact & Location — THE FOOD JUNCTION';
  }, []);

  return (
    <>
      <main className="min-h-screen pb-24 md:pb-12">
        <section className="bg-light-surface-bright border-b border-light-outline-variant/40 py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-1.5">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Visit &amp; Connect
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-md text-light-primary">
              Contact &amp; Location
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
              We look forward to welcoming you at our Bandra West dining room.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 flex flex-col justify-between gap-6 shadow-sm">
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="font-headline text-headline-md text-light-primary">{brand.restaurant_name}</h2>
                <p className="font-headline text-title-sm text-light-secondary italic">{brand.tagline}</p>
              </div>
              <div className="flex flex-col gap-4 font-body text-body-md">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <p className="font-title text-title-sm text-light-on-surface">Address</p>
                    <p className="text-light-on-surface-variant">{brand.full_address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">
                    call
                  </span>
                  <div>
                    <p className="font-title text-title-sm text-light-on-surface">Phone</p>
                    <a href={brand.phone_href} className="text-light-primary hover:underline">
                      {brand.phone} (Demo)
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-title-lg text-veg shrink-0" aria-hidden="true">
                    chat
                  </span>
                  <div>
                    <p className="font-title text-title-sm text-light-on-surface">WhatsApp Concierge</p>
                    <a
                      href={brand.whatsapp_short_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-light-primary hover:underline"
                    >
                      {brand.phone} (Instant Table &amp; Menu Help)
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-title-lg text-light-primary shrink-0" aria-hidden="true">
                    schedule
                  </span>
                  <div>
                    <p className="font-title text-title-sm text-light-on-surface">Opening Hours</p>
                    <p className="text-light-on-surface-variant">
                      Mon – Fri: {brand.hours_weekday}
                      <br />
                      Sat – Sun: {brand.hours_weekend}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={brand.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  directions
                </span>
                <span>Get Directions</span>
              </a>
              <a
                href={brand.phone_href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-title-sm text-light-primary" aria-hidden="true">
                  call
                </span>
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Google Maps Preview Card */}
          <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant/60 overflow-hidden flex flex-col justify-between shadow-sm">
            <div className="relative flex-1 min-h-[260px] bg-light-surface-container flex flex-col items-center justify-center p-6 text-center gap-3">
              <span className="w-14 h-14 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  map
                </span>
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                14, Heritage Spice Lane, Bandra West
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-sm">
                {brand.parking_note}
              </p>
              <a
                href={brand.maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 px-5 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer brand={brand} variant="compact" />
    </>
  );
}
