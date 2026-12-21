import { useEffect, useState } from 'react';
import {
  getBrandSettingsSync,
  getCategoriesSync,
  getCombosSync,
  getGallerySync,
  getMenuItemsSync,
  getOffersSync,
  hasSheetConfigFor,
} from '../services/menuService';

/**
 * Loads a slice of menu data with optional async Google Sheets refresh.
 * Starts in loading=true when remote Google Sheet URLs are configured for the tab(s)
 * so pages display their loading skeletons cleanly until live data arrives (falling
 * back to bundled JSON if a remote request fails).
 */
export function useMenuResource(syncGetter, asyncGetter, tabNames = []) {
  const tabs = Array.isArray(tabNames) ? tabNames : [tabNames];
  const hasRemote = tabs.some((tab) => hasSheetConfigFor(tab));

  const [data, setData] = useState(() => syncGetter());
  const [loading, setLoading] = useState(() => hasRemote);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!hasRemote) return;
    let active = true;
    setLoading(true);
    asyncGetter()
      .then((res) => {
        if (active) {
          setData(res);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) setError(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [asyncGetter, hasRemote]);

  return { data, loading, error };
}

export const defaultBrand = getBrandSettingsSync();
export const defaultCategories = getCategoriesSync();
export const defaultDishes = getMenuItemsSync();
export const defaultCombos = getCombosSync();
export const defaultOffers = getOffersSync();
export const defaultGallery = getGallerySync();
