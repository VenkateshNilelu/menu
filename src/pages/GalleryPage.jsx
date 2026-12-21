import { useEffect, useMemo, useState } from 'react';
import Footer from '../components/Footer';
import LightboxModal from '../components/LightboxModal';
import { GallerySkeletonGrid } from '../components/Skeletons';
import { defaultBrand, defaultGallery, useMenuResource } from '../hooks/useMenuData';
import { getBrandSettings, getGallery } from '../services/menuService';

const GALLERY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'Ambience', label: 'Ambience & Dining' },
  { id: 'Dishes', label: 'Signature Dishes' },
  { id: 'Kitchen', label: 'Kitchen' },
];

export default function GalleryPage() {
  const { data: brand } = useMenuResource(() => defaultBrand, getBrandSettings, 'brand_settings');
  const { data: gallery, loading } = useMenuResource(() => defaultGallery, getGallery, 'gallery');
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    document.title = 'Gallery — THE FOOD JUNCTION';
  }, []);

  const visibleItems = useMemo(
    () => (activeFilter === 'all' ? gallery : gallery.filter((g) => g.category === activeFilter)),
    [gallery, activeFilter]
  );

  const selectedItem = lightboxIndex !== null ? visibleItems[lightboxIndex] || null : null;

  return (
    <>
      <main className="min-h-screen pb-24 md:pb-12">
        <section className="bg-light-surface-bright border-b border-light-outline-variant/40 py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3">
            <div>
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                Ambience &amp; Culinary Craft
              </span>
              <h1 className="font-headline text-display-lg-mobile md:text-display-md text-light-primary">
                Restaurant Gallery
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                Step inside our dining room, open kitchen, and signature plated dishes. Tap any photo to view full screen.
              </p>
            </div>
            <div id="gallery-filters" className="flex items-center gap-2 overflow-x-auto pb-1">
              {GALLERY_FILTERS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveFilter(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`gal-tab px-4 py-1.5 rounded-full font-label text-label-md ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          {loading ? (
            <GallerySkeletonGrid count={8} />
          ) : (
            <div id="gallery-grid" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {visibleItems.map((g, idx) => (
              <button
                key={g.image_id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-sm text-left flex flex-col"
              >
                <div className="w-full aspect-[4/3] overflow-hidden bg-light-surface-container">
                  <img
                    src={g.image_url}
                    alt={g.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                </div>
                <div className="p-2.5 sm:p-3 flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-light-primary uppercase tracking-wide">
                    {g.category}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface line-clamp-1">{g.title}</span>
                </div>
              </button>
            ))}
            </div>
          )}
        </section>
      </main>

      <LightboxModal
        item={selectedItem}
        onClose={() => setLightboxIndex(null)}
        onPrev={
          visibleItems.length > 1
            ? () => setLightboxIndex((i) => (i - 1 + visibleItems.length) % visibleItems.length)
            : undefined
        }
        onNext={
          visibleItems.length > 1
            ? () => setLightboxIndex((i) => (i + 1) % visibleItems.length)
            : undefined
        }
      />

      <Footer brand={brand} variant="compact" />
    </>
  );
}
