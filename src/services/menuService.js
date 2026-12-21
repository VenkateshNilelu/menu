import brandSettingsData from '../data/brandSettings.json';
import categoriesData from '../data/categories.json';
import vegMenuData from '../data/vegMenu.json';
import nonVegMenuData from '../data/nonVegMenu.json';
import combosData from '../data/combos.json';
import offersData from '../data/offers.json';
import galleryData from '../data/gallery.json';
import { buildSheetTabUrl, parseSheetPayload } from './sheetParser';

const env = import.meta.env || {};
const GOOGLE_SHEET_URL = (env.VITE_GOOGLE_SHEET_URL || '').trim();
const FALLBACK_DISH_IMAGE = '/assets/hero/hero_indian_feast.jpg';

export const HAS_GOOGLE_SHEET = Boolean(GOOGLE_SHEET_URL);

function applyBrandEnvOverrides(baseBrand) {
  const phone = (env.VITE_RESTAURANT_PHONE || '').trim();
  const whatsapp = (env.VITE_WHATSAPP_URL || '').trim();
  const instagram = (env.VITE_INSTAGRAM_URL || '').trim();
  const maps = (env.VITE_GOOGLE_MAPS_URL || '').trim();
  const reviews = (env.VITE_GOOGLE_REVIEWS_URL || '').trim();

  return {
    ...baseBrand,
    ...(phone ? { phone, phone_href: `tel:${phone.replace(/[^+\d]/g, '')}` } : {}),
    ...(whatsapp ? { whatsapp_url: whatsapp, whatsapp_short_url: whatsapp } : {}),
    ...(instagram ? { instagram_url: instagram } : {}),
    ...(maps ? { maps_url: maps } : {}),
    ...(reviews ? { reviews_url: reviews } : {}),
  };
}

function normalizeBrandRows(rows, fallbackBrand) {
  if (!rows.length) return fallbackBrand;
  if ('key' in rows[0] && 'value' in rows[0]) {
    const mapped = {
      ...fallbackBrand,
      hero: { ...(fallbackBrand.hero || {}) },
      offer_banner: { ...(fallbackBrand.offer_banner || {}) },
    };
    for (const row of rows) {
      if (!row.key) continue;
      if (row.key.includes('.')) {
        const [group, field] = row.key.split('.', 2);
        mapped[group] = { ...(mapped[group] || {}), [field]: row.value };
      } else {
        mapped[row.key] = row.value;
      }
    }
    return mapped;
  }
  return { ...fallbackBrand, ...rows[0] };
}

async function fetchSheetTab(tabName, fallbackData) {
  if (!GOOGLE_SHEET_URL) return fallbackData;
  const url = `${buildSheetTabUrl(GOOGLE_SHEET_URL, tabName)}&_t=${Date.now()}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to fetch sheet tab "${tabName}": ${res.status}`);
  return parseSheetPayload(await res.text());
}

export const defaultBrand = applyBrandEnvOverrides(brandSettingsData);
export const defaultCategories = categoriesData
  .filter((c) => c.active !== false)
  .sort((a, b) => a.display_order - b.display_order);
export const defaultDishes = [...vegMenuData, ...nonVegMenuData];
export const defaultCombos = combosData;
export const defaultOffers = offersData.filter((o) => o.active !== false);
export const defaultGallery = galleryData;

export async function getBrandSettings() {
  const rows = await fetchSheetTab('brand_settings', []);
  return applyBrandEnvOverrides(normalizeBrandRows(rows, brandSettingsData));
}

export async function getCategories() {
  const rows = await fetchSheetTab('categories', categoriesData);
  return rows
    .filter((c) => c.category_id && c.category_name && c.active !== false)
    .sort((a, b) => a.display_order - b.display_order);
}

export async function getMenuItems() {
  const [veg, nonVeg] = await Promise.all([
    fetchSheetTab('veg', vegMenuData),
    fetchSheetTab('nonveg', nonVegMenuData),
  ]);
  return [
    ...veg.filter((d) => d.dish_name).map((d, i) => ({
      ...d,
      item_id: d.item_id || `veg-${i}`,
      food_type: d.food_type || 'veg',
      images: d.images?.length ? d.images : [FALLBACK_DISH_IMAGE],
    })),
    ...nonVeg.filter((d) => d.dish_name).map((d, i) => ({
      ...d,
      item_id: d.item_id || `nonveg-${i}`,
      food_type: d.food_type || 'nonveg',
      images: d.images?.length ? d.images : [FALLBACK_DISH_IMAGE],
    })),
  ];
}

export async function getCombos() {
  const rows = await fetchSheetTab('combos', combosData);
  return rows.filter((c) => c.combo_name);
}

export async function getOffers() {
  const rows = await fetchSheetTab('offers', offersData);
  return rows.filter((o) => o.title && o.active !== false);
}

export async function getGallery() {
  const rows = await fetchSheetTab('gallery', galleryData);
  return rows.filter((g) => g.title && g.image_url);
}
