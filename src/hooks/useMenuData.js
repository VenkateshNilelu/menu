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

const SHEET_TABS = [
  'brand_settings',
  'categories',
  'veg_menu',
  'nonveg_menu',
  'combos',
  'offers',
  'gallery',
];

function hasAnySheetConfigured() {
  return SHEET_TABS.some((tab) => hasSheetConfigFor(tab));
}

/**
 * Loads a slice of menu data with optional async Google Sheets refresh.
 * Initializes synchronously from bundled JSON so first render has no layout shift,
 * then resolves remote updates when Google Sheet URLs or VITE_SHEETS_ENDPOINT are set in .env.
 */
export function useMenuResource(syncGetter, asyncGetter) {
  const [data, setData] = useState(() => syncGetter());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!hasAnySheetConfigured()) return;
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
  }, [asyncGetter]);

  return { data, loading, error };
}

export const defaultBrand = getBrandSettingsSync();
export const defaultCategories = getCategoriesSync();
export const defaultDishes = getMenuItemsSync();
export const defaultCombos = getCombosSync();
export const defaultOffers = getOffersSync();
export const defaultGallery = getGallerySync();
