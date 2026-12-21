import { Link } from 'react-router-dom';

const iconBtnClass =
  'w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:bg-light-primary hover:text-light-on-primary hover:-translate-y-0.5 transition-all duration-state-change flex items-center justify-center shadow-sm';

export default function BrandHeader({ brand }) {
  return (
    <section id="brand-header" className="bg-light-surface-bright border-b border-light-outline-variant/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-5 text-center flex flex-col items-center gap-2.5">
        {/* Circular Restaurant Logo */}
        <div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-light-primary text-light-on-primary border-2 border-accent shadow-sm flex flex-col items-center justify-center shrink-0"
          aria-label="The Food Junction Emblem"
        >
          <span className="font-headline text-headline-sm sm:text-headline-md leading-none tracking-tight">
            {brand.emblem_short}
          </span>
          <span className="font-label text-label-sm text-accent tracking-widest uppercase">
            {brand.est_year}
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <h1
            data-design-text-token="display-lg-mobile"
            className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary tracking-tight"
          >
            {brand.restaurant_name}
          </h1>
          <p
            data-design-text-token="title-sm"
            className="font-headline text-title-sm sm:text-title-md text-light-secondary italic"
          >
            {brand.tagline}
          </p>
        </div>

        {/* Six Circular Social & Contact Icon Navigation — exact order from Stitch */}
        <nav aria-label="Restaurant Social and Contact Links" className="flex items-center justify-center gap-2.5 sm:gap-3.5 py-1.5">
          {/* 1. Instagram */}
          <a
            href={brand.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className={iconBtnClass}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.45a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
            </svg>
          </a>

          {/* 2. WhatsApp */}
          <a
            href={brand.whatsapp_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
            className={iconBtnClass}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.04 2a9.93 9.93 0 0 0-8.5 15.05L2 22l5.1-1.48A9.93 9.93 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.96 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.53.26.63.88 2.15.96 2.31.08.16.13.35.02.56-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.32-.13.62.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.08.18-.2.76-.89.96-1.19.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.99.3.15.5.23.58.35.07.12.07.7-.17 1.38Z" />
            </svg>
          </a>

          {/* 3. Google Maps */}
          <a
            href={brand.maps_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Maps"
            title="Google Maps"
            className={iconBtnClass}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
            </svg>
          </a>

          {/* 4. Google Reviews */}
          <a
            href={brand.reviews_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Reviews"
            title="Google Reviews"
            className={iconBtnClass}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 2.5 2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.46l-5.87 3.08 1.12-6.53L2.51 9.4l6.56-.95L12 2.5Z" />
            </svg>
          </a>

          {/* 5. Call */}
          <a
            href={brand.phone_href}
            aria-label="Call Restaurant"
            title={`Call ${brand.phone}`}
            className={iconBtnClass}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
            </svg>
          </a>

          {/* 6. Contact */}
          <Link
            to="/contact"
            aria-label="Contact Information"
            title="Contact & Location"
            className={iconBtnClass}
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H4Zm0 2 8 5 8-5v1.8l-8 5-8-5V7Z" />
            </svg>
          </Link>
        </nav>

        <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant max-w-xl text-pretty">
          {brand.description}
        </p>

        <div className="inline-flex items-center gap-1.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
            location_on
          </span>
          <span data-design-text-token="label-md" className="font-label text-label-md">
            {brand.short_location} · {brand.hours_summary}
          </span>
        </div>
      </div>
    </section>
  );
}
