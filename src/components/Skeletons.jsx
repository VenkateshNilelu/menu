export function CategoryTabsSkeleton() {
  const widths = ['w-14', 'w-24', 'w-28', 'w-20', 'w-32', 'w-24'];
  return (
    <div aria-label="Loading categories" className="flex items-center gap-2 overflow-x-auto no-scrollbar">
      {widths.map((w, idx) => (
        <div
          key={idx}
          className={`h-9 ${w} shrink-0 rounded-full bg-light-surface-container-high animate-pulse`}
        />
      ))}
    </div>
  );
}

export function DishSkeletonGrid({ count = 4 }) {
  return (
    <section
      id="loading-skeletons"
      aria-label="Loading menu items"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant/40 overflow-hidden animate-pulse flex flex-col justify-between"
        >
          <div>
            <div className="h-44 sm:h-48 bg-light-surface-container-high" />
            <div className="p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-sm bg-light-surface-container-high shrink-0" />
                <div className="h-5 w-2/3 bg-light-surface-container-high rounded-sm" />
              </div>
              <div className="h-3.5 w-full bg-light-surface-container rounded-sm" />
              <div className="h-3.5 w-4/5 bg-light-surface-container rounded-sm" />
            </div>
          </div>
          <div className="px-4 pb-4 pt-2.5 flex items-center justify-between border-t border-light-outline-variant/30">
            <div className="h-5 w-20 bg-light-surface-container-high rounded-sm" />
            <div className="h-8 w-24 bg-light-surface-container-high rounded-full" />
          </div>
        </div>
      ))}
    </section>
  );
}

export function ComboSkeletonGrid({ count = 6 }) {
  return (
    <div aria-label="Loading combos" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant/40 overflow-hidden animate-pulse flex flex-col justify-between"
        >
          <div>
            <div className="h-48 bg-light-surface-container-high" />
            <div className="p-4 flex flex-col gap-2">
              <div className="h-5 w-3/4 bg-light-surface-container-high rounded-sm" />
              <div className="h-3.5 w-full bg-light-surface-container rounded-sm" />
              <div className="h-3.5 w-5/6 bg-light-surface-container rounded-sm" />
              <div className="h-3.5 w-2/3 bg-light-surface-container-high rounded-sm mt-1" />
            </div>
          </div>
          <div className="px-4 pb-4 pt-3 flex items-center justify-between border-t border-light-outline-variant/30">
            <div className="h-6 w-24 bg-light-surface-container-high rounded-sm" />
            <div className="h-8 w-24 bg-light-surface-container-high rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function OfferSkeletonGrid({ count = 4 }) {
  return (
    <div aria-label="Loading offers" className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/40 overflow-hidden animate-pulse flex flex-col"
        >
          <div className="h-48 bg-light-surface-container-high" />
          <div className="p-5 flex flex-col gap-3">
            <div className="h-6 w-2/3 bg-light-surface-container-high rounded-sm" />
            <div className="h-4 w-full bg-light-surface-container rounded-sm" />
            <div className="h-4 w-5/6 bg-light-surface-container rounded-sm" />
            <div className="pt-3 border-t border-light-outline-variant/30 flex flex-col gap-2">
              <div className="h-4 w-1/2 bg-light-surface-container-high rounded-sm" />
              <div className="h-3.5 w-3/4 bg-light-surface-container rounded-sm" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function GallerySkeletonGrid({ count = 8 }) {
  return (
    <div aria-label="Loading gallery" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant/40 animate-pulse flex flex-col"
        >
          <div className="w-full aspect-[4/3] bg-light-surface-container-high" />
          <div className="p-2.5 sm:p-3 flex flex-col gap-1.5">
            <div className="h-3 w-16 bg-light-surface-container-high rounded-sm" />
            <div className="h-4 w-4/5 bg-light-surface-container rounded-sm" />
          </div>
        </div>
      ))}
    </div>
  );
}
