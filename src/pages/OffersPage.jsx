import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { OfferSkeletonGrid } from '../components/Skeletons';
import { defaultBrand, defaultOffers, useMenuResource } from '../hooks/useMenuData';
import { getBrandSettings, getOffers } from '../services/menuService';

export default function OffersPage() {
  const { data: brand } = useMenuResource(() => defaultBrand, getBrandSettings, 'brand_settings');
  const { data: offers, loading } = useMenuResource(() => defaultOffers, getOffers, 'offers');
  const [emptyShown, setEmptyShown] = useState(false);

  useEffect(() => {
    document.title = 'Special Offers — THE FOOD JUNCTION';
  }, []);

  const showEmpty = emptyShown || offers.length === 0;

  return (
    <>
      <main className="min-h-screen pb-24 md:pb-12">
        <section className="bg-light-surface-bright border-b border-light-outline-variant/40 py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Dine-In Privileges
              </span>
              <h1 className="font-headline text-display-lg-mobile md:text-display-md text-light-primary">
                Offers &amp; Seasonal Specials
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                Active dining privileges available directly at your table—mention the offer to your server.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEmptyShown((v) => !v)}
              className="self-start sm:self-auto px-4 py-2 rounded-full bg-light-surface-container border border-light-outline-variant font-label text-label-md text-light-on-surface-variant hover:text-light-primary"
            >
              Preview Empty Offers State
            </button>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          {loading ? (
            <OfferSkeletonGrid count={4} />
          ) : !showEmpty ? (
            <div id="offers-list" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offers.map((o) => (
                <article
                  key={o.offer_id}
                  className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 shadow-sm overflow-hidden flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden bg-light-surface-container">
                    <img src={o.image} alt={o.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 font-mono text-mono-sm px-3 py-1 rounded-full bg-light-primary text-light-on-primary border border-accent/50 shadow">
                      {o.tag}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="flex flex-col gap-1.5">
                      <h2 className="font-headline text-headline-md text-light-on-surface">{o.title}</h2>
                      <p className="font-body text-body-md text-light-on-surface-variant">{o.description}</p>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant/40 flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-light-primary font-label text-label-md">
                        <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                          schedule
                        </span>
                        <span>{o.validity}</span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        <strong>Applicable on:</strong> {o.applicable}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div
              id="no-offers-state"
              className="bg-light-surface-container-low rounded-xl border border-light-outline-variant/50 p-10 text-center flex flex-col items-center gap-3"
            >
              <span className="w-14 h-14 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  event_busy
                </span>
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">No active offers right now</h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Check back soon for seasonal chef specials, or explore our value Combos &amp; Thalis.
              </p>
              <div className="flex gap-3 mt-1">
                <button
                  type="button"
                  onClick={() => setEmptyShown(false)}
                  className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md"
                >
                  Show Active Offers
                </button>
                <Link
                  to="/combos"
                  className="px-5 py-2 rounded-full border border-light-outline-variant font-label text-label-md text-light-on-surface"
                >
                  View Combos
                </Link>
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer brand={brand} variant="compact" />
    </>
  );
}
