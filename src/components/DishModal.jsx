import { useEffect, useRef, useState } from 'react';

export default function DishModal({ dish, categories, phoneHref, onClose }) {
  const dialogRef = useRef(null);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setImageIndex(0);
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dish && !dialog.open) {
      dialog.showModal();
    } else if (!dish && dialog.open) {
      dialog.close();
    }
  }, [dish]);

  if (!dish) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const images = dish.images || [];
  const currentImg = images[imageIndex] || images[0];
  const isVeg = dish.food_type === 'veg';
  const catObj = categories.find((c) => c.category_id === dish.category);

  const prevImage = () => {
    setImageIndex((idx) => (idx - 1 + images.length) % images.length);
  };

  const nextImage = () => {
    setImageIndex((idx) => (idx + 1) % images.length);
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="dish-detail-modal"
      data-component-id="modal-standard"
      data-component-type="modal"
      data-component-variant="standard"
      aria-labelledby="modal-dish-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="p-0 m-0 sm:m-auto w-full max-w-full sm:max-w-2xl h-full sm:h-auto max-h-full sm:max-h-[90vh] rounded-none sm:rounded-xl bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-2xl backdrop:bg-brand-charcoal/70 overflow-hidden"
    >
      <div className="flex flex-col h-full max-h-screen sm:max-h-[90vh]">
        {/* Modal Top Image Carousel */}
        <div className="relative h-64 sm:h-80 bg-light-surface-container shrink-0 overflow-hidden">
          <img
            id="modal-main-img"
            src={currentImg}
            alt={dish.dish_name}
            className="w-full h-full object-cover transition-opacity duration-surface-enter"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dish details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-light-surface-container-lowest/95 text-light-on-surface shadow-md flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary transition-colors"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </button>
          <button
            type="button"
            onClick={prevImage}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface shadow flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={nextImage}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface shadow flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span>
          </button>
          <div id="modal-badge-overlay" className="absolute bottom-3 left-4 flex items-center gap-2">
            {dish.bestseller && (
              <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-accent text-on-accent shadow">
                Bestseller
              </span>
            )}
            {dish.chef_special && (
              <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-light-primary text-light-on-primary shadow">
                Chef Special
              </span>
            )}
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div id="modal-thumbnails" className="px-5 pt-3 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
          {images.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setImageIndex(i)}
              className={`w-14 h-14 rounded-sm overflow-hidden border-2 ${
                i === imageIndex ? 'border-light-primary' : 'border-transparent opacity-70'
              } shrink-0`}
            >
              <img src={src} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span
                  id="modal-diet-icon"
                  className={`w-4 h-4 rounded-sm border-2 ${
                    isVeg ? 'border-veg' : 'border-non-veg'
                  } flex items-center justify-center shrink-0`}
                >
                  <span className={`w-2 h-2 rounded-full ${isVeg ? 'bg-veg' : 'bg-non-veg'}`} />
                </span>
                <span
                  id="modal-category-label"
                  data-design-text-token="label-md"
                  className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wide"
                >
                  {catObj ? catObj.category_name : dish.category}
                </span>
              </div>
              <h2
                id="modal-dish-title"
                data-design-text-token="headline-lg"
                className="font-headline text-headline-md sm:text-headline-lg text-light-on-surface"
              >
                {dish.dish_name}
              </h2>
            </div>
            <div className="text-right shrink-0 tabular-nums">
              <div id="modal-selling-price" className="font-body text-headline-md text-light-primary font-semibold">
                ₹{dish.selling_price}
              </div>
              <div className="flex items-center justify-end gap-1.5">
                <span id="modal-actual-price" className="font-body text-body-sm text-light-on-surface-variant line-through">
                  ₹{dish.actual_price}
                </span>
                <span
                  id="modal-discount-badge"
                  className="font-label text-label-sm px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container"
                >
                  {dish.discount}% OFF
                </span>
              </div>
            </div>
          </div>

          <p id="modal-description" data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {dish.description}
          </p>

          {/* Dish Attributes Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant/40">
              <span className="font-label text-label-sm text-light-on-surface-variant block">Prep Time</span>
              <span id="modal-prep-time" className="font-title text-title-sm text-light-on-surface">
                {dish.prep_time}
              </span>
            </div>
            <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant/40">
              <span className="font-label text-label-sm text-light-on-surface-variant block">Portion</span>
              <span id="modal-portion" className="font-title text-title-sm text-light-on-surface">
                {dish.portion}
              </span>
            </div>
            <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant/40">
              <span className="font-label text-label-sm text-light-on-surface-variant block">Spice Level</span>
              <span id="modal-spice" className="font-title text-title-sm text-light-on-surface">
                {dish.spice}
              </span>
            </div>
            <div className="p-3 rounded-md bg-light-surface-container-low border border-light-outline-variant/40">
              <span className="font-label text-label-sm text-light-on-surface-variant block">Status</span>
              <span
                id="modal-availability"
                className={`font-title text-title-sm ${dish.available ? 'text-veg' : 'text-non-veg'}`}
              >
                {dish.available ? 'Available' : 'Sold Out'}
              </span>
            </div>
          </div>

          <div className="pt-1">
            <h3 className="font-title text-title-sm text-light-on-surface mb-1">Key Ingredients</h3>
            <p id="modal-ingredients" className="font-body text-body-sm text-light-on-surface-variant">
              {dish.ingredients}
            </p>
          </div>
        </div>

        <footer className="p-4 sm:px-6 border-t border-light-outline-variant/40 bg-light-surface-container-low flex items-center justify-between gap-3 shrink-0">
          <a href={phoneHref} className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline">
            <span className="material-symbols-outlined text-title-sm" aria-hidden="true">call</span>
            <span>Ask Server</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90"
          >
            Back to Menu
          </button>
        </footer>
      </div>
    </dialog>
  );
}
