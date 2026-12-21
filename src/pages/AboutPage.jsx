import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { defaultBrand, useMenuResource } from '../hooks/useMenuData';
import { getBrandSettings } from '../services/menuService';

export default function AboutPage() {
  const { data: brand } = useMenuResource(() => defaultBrand, getBrandSettings, 'brand_settings');

  useEffect(() => {
    document.title = 'About Us — THE FOOD JUNCTION';
  }, []);

  return (
    <>
      <main className="min-h-screen pb-24 md:pb-12">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
              Our Story · Est. 2018
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-md text-light-primary text-balance">
              MORE THAN FOOD. IT&apos;S AN EXPERIENCE.
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Born in the heart of Bandra West, The Food Junction celebrates timeless Indian culinary craft—from slow-simmered copper-pot gravies to charcoal-kissed tandoor classics—served in a warm, welcoming dining room.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/"
                className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
              >
                Explore Our Menu
              </Link>
              <Link
                to="/contact"
                className="px-6 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-lg text-light-on-surface"
              >
                Visit Us
              </Link>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-md border border-light-outline-variant/50 aspect-[4/3]">
            <img
              src="/assets/gallery/ambience_dining.jpg"
              alt="The Food Junction dining room"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="bg-light-surface-container-lowest p-6 rounded-md border border-light-outline-variant/60 flex flex-col gap-2">
            <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">
              spa
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface">Fresh Ingredients Daily</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Farm-sourced produce, artisan malai paneer, and whole spices roasted and stone-ground every morning.
            </p>
          </article>
          <article className="bg-light-surface-container-lowest p-6 rounded-md border border-light-outline-variant/60 flex flex-col gap-2">
            <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">
              local_fire_department
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface">Our Culinary Speciality</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Traditional clay-pot dum biryanis, charcoal tandoor kebabs, and overnight slow-cooked Dal Makhani.
            </p>
          </article>
          <article className="bg-light-surface-container-lowest p-6 rounded-md border border-light-outline-variant/60 flex flex-col gap-2">
            <span className="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">
              verified
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface">Quality Commitment</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Zero artificial colours or preservatives—every dish is prepared fresh to order in our open kitchen.
            </p>
          </article>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant/50 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="rounded-lg overflow-hidden aspect-[4/3]">
              <img
                src="/assets/gallery/ambience_kitchen.jpg"
                alt="Chef plating at The Food Junction"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-headline-lg text-light-primary">Dining Hours &amp; Address</h2>
              <div className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
                <p>
                  <strong>Monday – Friday:</strong> {brand.hours_weekday}
                </p>
                <p>
                  <strong>Saturday – Sunday:</strong> {brand.hours_weekend}
                </p>
                <p>
                  <strong>Address:</strong> {brand.address}
                </p>
              </div>
              <Link
                to="/contact"
                className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  directions
                </span>
                <span>Directions &amp; Contact</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer brand={brand} variant="compact" />
    </>
  );
}
