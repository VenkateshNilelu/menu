import { useEffect, useRef } from 'react';

export default function ComboModal({ combo, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (combo && !dialog.open) {
      dialog.showModal();
    } else if (!combo && dialog.open) {
      dialog.close();
    }
  }, [combo]);

  if (!combo) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  const savings = combo.original_price - combo.price;

  return (
    <dialog
      ref={dialogRef}
      id="combo-modal"
      aria-labelledby="combo-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="p-0 m-0 sm:m-auto w-full max-w-full sm:max-w-lg h-full sm:h-auto rounded-none sm:rounded-xl bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-2xl backdrop:bg-brand-charcoal/70 overflow-hidden"
    >
      <div className="flex flex-col h-full">
        <div className="relative h-56 bg-light-surface-container">
          <img id="combo-modal-img" src={combo.image} alt={combo.combo_name} className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-light-surface-container-lowest/95 text-light-on-surface shadow flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </button>
        </div>
        <div className="p-5 flex-1 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <h2 id="combo-modal-title" className="font-headline text-headline-md text-light-on-surface">
              {combo.combo_name}
            </h2>
            <span
              id="combo-modal-savings"
              className="font-label text-label-sm px-2.5 py-1 rounded-full bg-accent text-on-accent shrink-0"
            >
              Save ₹{savings}
            </span>
          </div>
          <p id="combo-modal-desc" className="font-body text-body-md text-light-on-surface-variant">
            {combo.description}
          </p>
          <div className="p-3.5 rounded-md bg-light-surface-container-low border border-light-outline-variant/40">
            <h3 className="font-title text-title-sm text-light-on-surface mb-1.5">Items Included</h3>
            <ul id="combo-modal-items" className="font-body text-body-sm text-light-on-surface-variant list-disc pl-5 flex flex-col gap-1">
              {combo.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="flex items-baseline gap-2.5 tabular-nums pt-1">
            <span id="combo-modal-price" className="font-body text-headline-md font-semibold text-light-primary">
              ₹{combo.price}
            </span>
            <span id="combo-modal-original" className="font-body text-body-md text-light-on-surface-variant line-through">
              ₹{combo.original_price}
            </span>
          </div>
        </div>
        <footer className="p-4 border-t border-light-outline-variant/40 bg-light-surface-container-low flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
          >
            Close Details
          </button>
        </footer>
      </div>
    </dialog>
  );
}
