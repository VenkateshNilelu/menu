export default function DishCard({ dish, onSelect }) {
  const isVeg = dish.food_type === 'veg';
  const dietBorder = isVeg ? 'border-veg' : 'border-non-veg';
  const dietDot = isVeg ? 'bg-veg' : 'bg-non-veg';
  const soldOut = !dish.available;

  return (
    <article
      data-component-id="card-action"
      data-component-type="card"
      data-component-variant="action"
      onClick={() => onSelect(dish)}
      className={`group cursor-pointer bg-light-surface-container-lowest rounded-md border border-light-outline-variant/60 shadow-sm hover:shadow-md transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 overflow-hidden flex flex-col justify-between ${
        soldOut ? 'opacity-75' : ''
      }`}
    >
      <div>
        <div className="relative h-44 sm:h-48 overflow-hidden bg-light-surface-container">
          <img
            src={dish.images[0]}
            alt={dish.dish_name}
            loading="lazy"
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter ${
              soldOut ? 'grayscale' : ''
            }`}
          />
          <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
            {dish.bestseller && (
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-accent text-on-accent shadow-sm"
              >
                Bestseller
              </span>
            )}
            {dish.chef_special && (
              <span
                data-design-text-token="label-sm"
                className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-primary/30 shadow-sm"
              >
                Chef Special
              </span>
            )}
          </div>
          {soldOut ? (
            <span
              data-design-text-token="label-sm"
              className="absolute top-2.5 right-2.5 font-label text-label-sm px-2.5 py-0.5 rounded-full bg-brand-charcoal text-light-on-primary"
            >
              Sold Out
            </span>
          ) : (
            <span
              data-design-text-token="label-sm"
              className="absolute top-2.5 right-2.5 font-label text-label-sm px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-semibold"
            >
              {dish.discount}% OFF
            </span>
          )}
        </div>
        <div className="p-4 flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span
              className={`w-3.5 h-3.5 rounded-sm border-2 ${dietBorder} flex items-center justify-center shrink-0`}
              aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${dietDot}`} />
            </span>
            <h3 data-design-text-token="title-lg" className="font-headline text-title-lg text-light-on-surface leading-snug">
              {dish.dish_name}
            </h3>
          </div>
          <p data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant line-clamp-2 text-pretty">
            {dish.description}
          </p>
        </div>
      </div>
      <footer className="px-4 pb-4 pt-2.5 flex items-center justify-between gap-2 border-t border-light-outline-variant/30">
        <div className="flex items-baseline gap-2 tabular-nums">
          <span data-design-text-token="title-md" className="font-body text-title-md font-semibold text-light-primary">
            ₹{dish.selling_price}
          </span>
          <span data-design-text-token="body-sm" className="font-body text-body-sm text-light-on-surface-variant line-through">
            ₹{dish.actual_price}
          </span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(dish);
          }}
          className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full ${
            soldOut
              ? 'bg-light-surface-container-high text-light-on-surface'
              : 'bg-light-primary text-light-on-primary hover:opacity-90'
          } transition-opacity`}
        >
          <span data-design-text-token="label-md" className="font-label text-label-md">
            {soldOut ? 'Details' : 'View Details'}
          </span>
        </button>
      </footer>
    </article>
  );
}
