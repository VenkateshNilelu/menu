import { useEffect, useRef } from 'react';

export default function LightboxModal({ item, onClose, onPrev, onNext }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onPrev, onNext]);

  if (!item) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  return (
    <dialog
      ref={dialogRef}
      id="lightbox-modal"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="p-0 m-auto w-full max-w-4xl bg-transparent backdrop:bg-brand-charcoal/90 border-0"
    >
      <div className="relative flex flex-col items-center p-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="self-end mb-2 w-10 h-10 rounded-full bg-light-surface-container-lowest text-light-on-surface flex items-center justify-center shadow-lg"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
        </button>
        <div className="relative flex items-center justify-center w-full">
          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous gallery photo"
              className="absolute left-2 w-10 h-10 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface shadow-lg flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">chevron_left</span>
            </button>
          )}
          <img
            id="lightbox-img"
            src={item.image_url}
            alt={item.title}
            className="max-h-[75vh] w-auto rounded-lg shadow-2xl object-contain"
          />
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next gallery photo"
              className="absolute right-2 w-10 h-10 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface shadow-lg flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span>
            </button>
          )}
        </div>
        <p id="lightbox-caption" className="mt-3 font-headline text-title-lg text-light-on-primary text-center">
          {item.title}
        </p>
      </div>
    </dialog>
  );
}
