import { useEffect, useState } from 'react';
import ComboModal from '../components/ComboModal';
import Footer from '../components/Footer';
import { CardSkeletonGrid } from '../components/Skeletons';
import { useMenuResource } from '../hooks/useMenuData';
import { defaultCombos, getCombos } from '../services/menuService';

export default function CombosPage({ brand }) {
  const { data: combos, loading } = useMenuResource(defaultCombos, getCombos);
  const [selectedComboId, setSelectedComboId] = useState(null);
  const selectedCombo = selectedComboId
    ? combos.find((c) => c.combo_id === selectedComboId) || null
    : null;

  useEffect(() => {
    document.title = 'Combos & Special Menus — THE FOOD JUNCTION';
  }, []);

  return (
    <>
      <main className="min-h-screen pb-24 md:pb-12">
        <section className="bg-light-surface-bright border-b border-light-outline-variant/40 py-6 sm:py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-2">
            <span
              data-design-text-token="label-md"
              className="font-label text-label-md uppercase tracking-widest text-light-secondary"
            >
              Curated Table Experiences
            </span>
            <h1
              data-design-text-token="display-lg-mobile"
              className="font-headline text-display-lg-mobile md:text-display-md text-light-primary"
            >
              Combos &amp; Special Menus
            </h1>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
              Thoughtfully paired thalis, royal feasts, and weekday lunch specials crafted for sharing.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          {loading ? (
            <CardSkeletonGrid variant="combo" />
          ) : (
            <div id="combos-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {combos.map((c) => {
              const savings = c.original_price - c.price;
              return (
                <article
                  key={c.combo_id}
                  onClick={() => setSelectedComboId(c.combo_id)}
                  className="group cursor-pointer bg-light-surface-container-lowest rounded-md border border-light-outline-variant/60 shadow-sm hover:shadow-md transition-transform duration-state-change hover:-translate-y-0.5 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden bg-light-surface-container">
                      <img
                        src={c.image}
                        alt={c.combo_name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                      />
                      <span className="absolute top-3 right-3 font-label text-label-sm px-3 py-1 rounded-full bg-accent text-on-accent font-semibold shadow-sm">
                        Save ₹{savings}
                      </span>
                    </div>
                    <div className="p-4 flex flex-col gap-2">
                      <h2 className="font-headline text-headline-sm text-light-on-surface">{c.combo_name}</h2>
                      <p className="font-body text-body-sm text-light-on-surface-variant">{c.description}</p>
                      <p className="font-label text-label-sm text-light-primary">
                        {c.items.slice(0, 3).join(' · ')} + more
                      </p>
                    </div>
                  </div>
                  <footer className="px-4 pb-4 pt-3 flex items-center justify-between border-t border-light-outline-variant/30">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="font-body text-title-lg font-semibold text-light-primary">₹{c.price}</span>
                      <span className="font-body text-body-sm text-light-on-surface-variant line-through">
                        ₹{c.original_price}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedComboId(c.combo_id);
                      }}
                      className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md"
                    >
                      View Details
                    </button>
                  </footer>
                </article>
              );
            })}
            </div>
          )}
        </section>
      </main>

      <ComboModal combo={selectedCombo} onClose={() => setSelectedComboId(null)} />

      <Footer brand={brand} variant="compact" />
    </>
  );
}
