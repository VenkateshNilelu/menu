import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BrandHeader from '../components/BrandHeader';
import DishCard from '../components/DishCard';
import DishModal from '../components/DishModal';
import Footer from '../components/Footer';
import {
  defaultBrand,
  defaultCategories,
  defaultDishes,
  useMenuResource,
} from '../hooks/useMenuData';
import {
  getBrandSettings,
  getCategories,
  getMenuItems,
} from '../services/menuService';

export default function MenuHomePage() {
  const { hash } = useLocation();
  const { data: brand } = useMenuResource(() => defaultBrand, getBrandSettings);
  const { data: categories } = useMenuResource(() => defaultCategories, getCategories);
  const { data: dishes, loading } = useMenuResource(() => defaultDishes, getMenuItems);

  const [category, setCategory] = useState('all');
  const [diet, setDiet] = useState('all');
  const [search, setSearch] = useState('');
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [discountOnly, setDiscountOnly] = useState(false);
  const [under250Only, setUnder250Only] = useState(false);
  const [sort, setSort] = useState('default');
  const [skeletonPreview, setSkeletonPreview] = useState(false);
  const [modalDish, setModalDish] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.title = 'THE FOOD JUNCTION — Digital Menu | Restaurant Menu Pro';
  }, []);

  useEffect(() => {
    if (hash === '#menu-section') {
      const el = document.getElementById('menu-section');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    }
  }, [hash]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredDishes = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = dishes.filter((dish) => {
      if (category !== 'all' && dish.category !== category) return false;
      if (diet !== 'all' && dish.food_type !== diet) return false;
      if (bestsellerOnly && !dish.bestseller) return false;
      if (discountOnly && dish.discount < 15) return false;
      if (under250Only && dish.selling_price >= 250) return false;
      if (q) {
        const hay = `${dish.dish_name} ${dish.description} ${dish.ingredients || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => a.selling_price - b.selling_price);
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => b.selling_price - a.selling_price);
    }
    return list;
  }, [dishes, category, diet, search, bestsellerOnly, discountOnly, under250Only, sort]);

  const activeCategories = useMemo(
    () =>
      categories.filter(
        (c) => c.category_id !== 'all' && (category === 'all' || c.category_id === category)
      ),
    [categories, category]
  );

  const resetAllFilters = () => {
    setCategory('all');
    setDiet('all');
    setSearch('');
    setBestsellerOnly(false);
    setDiscountOnly(false);
    setUnder250Only(false);
    setSort('default');
  };

  const triggerSkeletonDemo = () => {
    setSkeletonPreview(true);
    setTimeout(() => setSkeletonPreview(false), 900);
  };

  const isLoading = loading || skeletonPreview;

  return (
    <>
      <main className="min-h-screen pb-24 md:pb-12">
        {/* SECTION A: Restaurant Brand Header */}
        <BrandHeader brand={brand} />

        {/* SECTION B: Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
          <div className="relative rounded-xl overflow-hidden shadow-md min-h-[200px] sm:min-h-[280px] lg:min-h-[340px] flex items-end">
            <img
              src={brand.hero.image}
              alt={brand.hero.image_alt}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/95 via-brand-charcoal/75 to-brand-charcoal/30" />
            <div className="relative z-10 p-5 sm:p-8 lg:p-10 max-w-2xl flex flex-col items-start gap-2.5">
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm uppercase tracking-widest px-3 py-1 rounded-full bg-accent text-on-accent"
              >
                {brand.hero.badge}
              </span>
              <h2
                data-design-text-token="display-md-mobile"
                className="font-headline text-display-md-mobile md:text-display-lg text-light-on-primary text-balance"
              >
                {brand.hero.title}
              </h2>
              <p
                data-design-text-token="body-md"
                className="font-body text-body-md md:text-body-lg text-brand-cream/90 text-pretty"
              >
                {brand.hero.subtitle}
              </p>
              <a
                href="#menu-section"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="mt-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary border border-accent/40 hover:opacity-95 active:scale-95 transition-all duration-state-change"
              >
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  {brand.hero.cta}
                </span>
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  arrow_downward
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* SECTION C: Sticky Category Navigation */}
        <div
          id="menu-section"
          className="sticky top-0 md:top-16 z-20 bg-light-surface/95 border-b border-light-outline-variant/50 shadow-sm mt-3"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
            <div
              id="category-tabs"
              role="tablist"
              aria-label="Menu Categories"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar"
            >
              {categories.map((cat) => {
                const active = category === cat.category_id;
                return (
                  <button
                    key={cat.category_id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.category_id)}
                    className={`px-4 py-2 rounded-full whitespace-nowrap font-label text-label-md sm:text-label-lg transition-colors duration-state-change ${
                      active
                        ? 'bg-light-primary text-light-on-primary shadow-sm'
                        : 'bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high'
                    }`}
                  >
                    {cat.category_name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 flex flex-col gap-5">
          {/* SECTION D: Veg and Non-Veg Navigation */}
          <section
            aria-label="Dietary Preference Selector"
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
          >
            <div className="grid grid-cols-2 sm:inline-flex p-1.5 rounded-full bg-light-surface-container border border-light-outline-variant/50 gap-1.5">
              <button
                id="btn-veg-menu"
                type="button"
                onClick={() => setDiet('veg')}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full transition-colors duration-state-change ${
                  diet === 'veg'
                    ? 'bg-veg-container text-on-veg-container border-2 border-veg font-semibold'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant/40'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-sm border-2 border-veg flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-veg" />
                </span>
                <span data-design-text-token="label-md" className="font-label text-label-md sm:text-label-lg whitespace-nowrap">
                  VEG MENU
                </span>
              </button>
              <button
                id="btn-nonveg-menu"
                type="button"
                onClick={() => setDiet('nonveg')}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full transition-colors duration-state-change ${
                  diet === 'nonveg'
                    ? 'bg-non-veg-container text-on-non-veg-container border-2 border-non-veg font-semibold'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant/40'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-sm border-2 border-non-veg flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-non-veg" />
                </span>
                <span data-design-text-token="label-md" className="font-label text-label-md sm:text-label-lg whitespace-nowrap">
                  NON-VEG MENU
                </span>
              </button>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2">
              <button
                id="btn-all-diet"
                type="button"
                onClick={() => setDiet('all')}
                className={`px-4 py-2 rounded-full font-label text-label-md transition-colors ${
                  diet === 'all'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                }`}
              >
                Show All Dishes
              </button>
              <Link
                to="/combos"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container border border-accent/40 hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  restaurant_menu
                </span>
                <span data-design-text-token="label-md" className="font-label text-label-md whitespace-nowrap">
                  Combos &amp; Thalis
                </span>
              </Link>
            </div>
          </section>

          {/* SECTION E: Search and Filtering */}
          <section
            aria-label="Search and Filters"
            className="bg-light-surface-container-low rounded-lg border border-light-outline-variant/50 p-3.5 sm:p-4 flex flex-col gap-3"
          >
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  id="search-input"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search dishes (e.g. Paneer, Biryani, Naan)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-light-primary"
                />
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="sr-only">
                  Sort dishes
                </label>
                <select
                  id="sort-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface focus:border-light-primary focus:ring-light-primary"
                >
                  <option value="default">Sort: Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              <button
                type="button"
                aria-pressed={bestsellerOnly}
                onClick={() => setBestsellerOnly((v) => !v)}
                className={`filter-chip inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-label text-label-md whitespace-nowrap transition-colors ${
                  bestsellerOnly
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-label-lg text-accent" aria-hidden="true">
                  star
                </span>
                <span>Bestseller</span>
              </button>
              <button
                type="button"
                aria-pressed={discountOnly}
                onClick={() => setDiscountOnly((v) => !v)}
                className={`filter-chip inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-label text-label-md whitespace-nowrap transition-colors ${
                  discountOnly
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-label-lg ${
                    discountOnly ? 'text-light-on-primary' : 'text-light-primary'
                  }`}
                  aria-hidden="true"
                >
                  local_offer
                </span>
                <span>Discounts</span>
              </button>
              <button
                type="button"
                aria-pressed={under250Only}
                onClick={() => setUnder250Only((v) => !v)}
                className={`filter-chip inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-label text-label-md whitespace-nowrap transition-colors ${
                  under250Only
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface'
                }`}
              >
                <span>Under ₹250</span>
              </button>
              <button
                type="button"
                onClick={triggerSkeletonDemo}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm whitespace-nowrap hover:text-light-primary"
              >
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                  refresh
                </span>
                <span>Preview Loading</span>
              </button>
            </div>
          </section>

          {/* SECTION F: Special Offers Banner */}
          <section aria-label="Special Offer">
            <Link
              to="/offers"
              className="group relative rounded-xl overflow-hidden border border-accent/50 shadow-sm flex flex-col sm:flex-row items-stretch bg-light-primary text-light-on-primary"
            >
              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-center gap-1.5 z-10">
                <span
                  data-design-text-token="label-sm"
                  className="font-mono text-mono-sm uppercase tracking-wider text-accent"
                >
                  {brand.offer_banner.eyebrow}
                </span>
                <h2
                  data-design-text-token="headline-lg"
                  className="font-headline text-headline-md sm:text-headline-lg text-light-on-primary"
                >
                  {brand.offer_banner.title}
                </h2>
                <p data-design-text-token="body-md" className="font-body text-body-md text-brand-cream/90">
                  {brand.offer_banner.subtitle}
                </p>
                <span className="mt-2 inline-flex items-center gap-1.5 font-label text-label-lg text-accent group-hover:translate-x-1 transition-transform">
                  <span>{brand.offer_banner.cta}</span>
                  <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
              <div className="sm:w-2/5 h-36 sm:h-auto relative overflow-hidden">
                <img
                  src={brand.offer_banner.image}
                  alt={brand.offer_banner.image_alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
              </div>
            </Link>
          </section>

          {/* Loading Skeletons State */}
          {isLoading && (
            <section
              id="loading-skeletons"
              aria-label="Loading menu items"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className={`${
                    idx === 2 ? 'hidden lg:flex' : 'flex'
                  } bg-light-surface-container-lowest rounded-md border border-light-outline-variant/40 overflow-hidden animate-pulse p-4 flex-col gap-3`}
                >
                  <div className="h-44 bg-light-surface-container-high rounded-sm" />
                  <div className="h-5 w-2/3 bg-light-surface-container-high rounded-sm" />
                  <div className="h-4 w-full bg-light-surface-container rounded-sm" />
                  <div className="h-8 w-1/2 bg-light-surface-container-high rounded-full mt-2" />
                </div>
              ))}
            </section>
          )}

          {/* Empty Search Results State */}
          {!isLoading && filteredDishes.length === 0 && (
            <section
              id="empty-state"
              aria-label="No dishes found"
              className="bg-light-surface-container-low rounded-xl border border-light-outline-variant/50 p-8 sm:p-12 text-center flex flex-col items-center gap-3"
            >
              <span className="w-14 h-14 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  search_off
                </span>
              </span>
              <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-surface">
                No matching dishes found
              </h3>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Try clearing your search or dietary filters to explore our full freshly prepared menu.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-1 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90"
              >
                Reset All Filters
              </button>
            </section>
          )}

          {/* SECTION G: Food Categories and Dishes */}
          {!isLoading && filteredDishes.length > 0 && (
            <div id="menu-categories-container" className="flex flex-col gap-10">
              {activeCategories.map((cat) => {
                const catDishes = filteredDishes.filter((d) => d.category === cat.category_id);
                if (catDishes.length === 0) return null;
                return (
                  <section key={cat.category_id} aria-labelledby={`cat-${cat.category_id}`} className="flex flex-col gap-4">
                    <div className="flex items-baseline justify-between border-b border-light-outline-variant/50 pb-2">
                      <h2
                        id={`cat-${cat.category_id}`}
                        data-design-text-token="headline-lg"
                        className="font-headline text-headline-md sm:text-headline-lg text-light-primary"
                      >
                        {cat.category_name}
                      </h2>
                      <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant">
                        {catDishes.length} {catDishes.length === 1 ? 'dish' : 'dishes'}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 items-stretch">
                      {catDishes.map((dish) => (
                        <DishCard key={dish.item_id} dish={dish} onSelect={setModalDish} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <DishModal
        dish={modalDish}
        categories={categories}
        phoneHref={brand.phone_href}
        onClose={() => setModalDish(null)}
      />

      <Footer brand={brand} variant="home" />

      {/* Back to Top Button */}
      <button
        id="back-to-top"
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`${
          showBackToTop ? 'flex' : 'hidden'
        } fixed bottom-20 md:bottom-6 right-4 z-30 w-11 h-11 rounded-full bg-light-primary text-light-on-primary shadow-lg border border-accent/50 items-center justify-center hover:opacity-90 transition-opacity`}
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          arrow_upward
        </span>
      </button>
    </>
  );
}
