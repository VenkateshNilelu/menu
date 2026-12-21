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

const PRESETS = {
  dish: {
    id: 'loading-skeletons',
    label: 'Loading menu items',
    count: 4,
    gridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5',
    cardClass: 'rounded-md',
    imageClass: 'h-44 sm:h-48',
    bodyLines: ['h-5 w-2/3 bg-light-surface-container-high', 'h-3.5 w-full bg-light-surface-container', 'h-3.5 w-4/5 bg-light-surface-container'],
    hasFooter: true,
  },
  combo: {
    label: 'Loading combos',
    count: 6,
    gridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5',
    cardClass: 'rounded-md',
    imageClass: 'h-48',
    bodyLines: ['h-5 w-3/4 bg-light-surface-container-high', 'h-3.5 w-full bg-light-surface-container', 'h-3.5 w-2/3 bg-light-surface-container-high'],
    hasFooter: true,
  },
  offer: {
    label: 'Loading offers',
    count: 4,
    gridClass: 'grid grid-cols-1 md:grid-cols-2 gap-6',
    cardClass: 'rounded-xl',
    imageClass: 'h-48',
    bodyLines: ['h-6 w-2/3 bg-light-surface-container-high', 'h-4 w-full bg-light-surface-container', 'h-4 w-1/2 bg-light-surface-container-high'],
    hasFooter: false,
  },
  gallery: {
    label: 'Loading gallery',
    count: 8,
    gridClass: 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4',
    cardClass: 'rounded-md',
    imageClass: 'w-full aspect-[4/3]',
    bodyLines: ['h-3 w-16 bg-light-surface-container-high', 'h-4 w-4/5 bg-light-surface-container'],
    hasFooter: false,
  },
};

export function CardSkeletonGrid({ variant }) {
  const cfg = PRESETS[variant];
  const Tag = cfg.id ? 'section' : 'div';

  return (
    <Tag id={cfg.id} aria-label={cfg.label} className={cfg.gridClass}>
      {Array.from({ length: cfg.count }).map((_, idx) => (
        <div
          key={idx}
          className={`bg-light-surface-container-lowest ${cfg.cardClass} border border-light-outline-variant/40 overflow-hidden animate-pulse flex flex-col justify-between`}
        >
          <div>
            <div className={`${cfg.imageClass} bg-light-surface-container-high`} />
            <div className="p-4 flex flex-col gap-2">
              {cfg.bodyLines.map((lineCls, i) => (
                <div key={i} className={`${lineCls} rounded-sm`} />
              ))}
            </div>
          </div>
          {cfg.hasFooter && (
            <div className="px-4 pb-4 pt-2.5 flex items-center justify-between border-t border-light-outline-variant/30">
              <div className="h-5 w-20 bg-light-surface-container-high rounded-sm" />
              <div className="h-8 w-24 bg-light-surface-container-high rounded-full" />
            </div>
          )}
        </div>
      ))}
    </Tag>
  );
}
