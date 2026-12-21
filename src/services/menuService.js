import brandSettingsData from '../data/brandSettings.json';
import categoriesData from '../data/categories.json';
import vegMenuData from '../data/vegMenu.json';
import nonVegMenuData from '../data/nonVegMenu.json';
import combosData from '../data/combos.json';
import offersData from '../data/offers.json';
import galleryData from '../data/gallery.json';
import { buildSheetTabUrl, parseSheetPayload, resolveSheetFetchUrl } from './sheetParser';

const env = import.meta.env || {};

const SINGLE_SHEET_URL = (env.VITE_GOOGLE_SHEET_URL || env.VITE_SHEETS_ENDPOINT || '').trim();

const OPTIONAL_TAB_OVERRIDES = {
  brand_settings: env.VITE_SHEET_BRAND_SETTINGS_URL || '',
  categories: env.VITE_SHEET_CATEGORIES_URL || '',
  veg: env.VITE_SHEET_VEG_MENU_URL || '',
  nonveg: env.VITE_SHEET_NONVEG_MENU_URL || '',
  combos: env.VITE_SHEET_COMBOS_URL || '',
  offers: env.VITE_SHEET_OFFERS_URL || '',
  gallery: env.VITE_SHEET_GALLERY_URL || '',
};

export function hasSheetConfigFor(tabName) {
  return Boolean(OPTIONAL_TAB_OVERRIDES[tabName] || SINGLE_SHEET_URL);
}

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

function normalizeBrandRows(payload, fallbackBrand) {
  if (!payload) return fallbackBrand;
  if (!Array.isArray(payload)) return { ...fallbackBrand, ...payload };
  if (payload.length === 0) return fallbackBrand;

  // Supports either a key/value 2-column sheet (including dot-keys like hero.title) or a single-row sheet
  if ('key' in payload[0] && 'value' in payload[0]) {
    const mapped = {
      ...fallbackBrand,
      hero: { ...(fallbackBrand.hero || {}) },
      offer_banner: { ...(fallbackBrand.offer_banner || {}) },
    };
    for (const row of payload) {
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
  return { ...fallbackBrand, ...payload[0] };
}

async function fetchSheetTab(tabName, fallbackData) {
  const tabOverride = OPTIONAL_TAB_OVERRIDES[tabName];
  const fetchUrl = tabOverride
    ? resolveSheetFetchUrl(tabOverride)
    : buildSheetTabUrl(SINGLE_SHEET_URL, tabName);

  if (!fetchUrl) return fallbackData;

  const res = await fetch(fetchUrl);
  if (!res.ok) {
    throw new Error(`Failed to fetch sheet tab "${tabName}": ${res.status}`);
  }
  const text = await res.text();
  return parseSheetPayload(text, res.headers.get('content-type') || '');
}

export function getBrandSettingsSync() {
  return applyBrandEnvOverrides(brandSettingsData);
}

export function getCategoriesSync() {
  return categoriesData.filter((c) => c.active !== false).sort((a, b) => a.display_order - b.display_order);
}

export function getMenuItemsSync() {
  return [...vegMenuData, ...nonVegMenuData];
}

export function getCombosSync() {
  return combosData;
}

export function getOffersSync() {
  return offersData.filter((o) => o.active !== false);
}

export function getGallerySync() {
  return galleryData;
}

export async function getBrandSettings() {
  const payload = await fetchSheetTab('brand_settings', brandSettingsData);
  return applyBrandEnvOverrides(normalizeBrandRows(payload, brandSettingsData));
}

export async function getCategories() {
  const rows = await fetchSheetTab('categories', categoriesData);
  return rows.filter((c) => c.active !== false).sort((a, b) => a.display_order - b.display_order);
}

export async function getMenuItems() {
  const [veg, nonVeg] = await Promise.all([
    fetchSheetTab('veg', vegMenuData),
    fetchSheetTab('nonveg', nonVegMenuData),
  ]);
  return [
    ...veg.map((d) => ({ ...d, food_type: d.food_type || 'veg' })),
    ...nonVeg.map((d) => ({ ...d, food_type: d.food_type || 'nonveg' })),
  ];
}

export async function getCombos() {
  return fetchSheetTab('combos', combosData);
}

export async function getOffers() {
  const rows = await fetchSheetTab('offers', offersData);
  return rows.filter((o) => o.active !== false);
}

export async function getGallery() {
  return fetchSheetTab('gallery', galleryData);
}

export async function getAllMenuData() {
  const [brand, categories, dishes, combos, offers, gallery] = await Promise.all([
    getBrandSettings(),
    getCategories(),
    getMenuItems(),
    getCombos(),
    getOffers(),
    getGallery(),
  ]);
  return { brand, categories, dishes, combos, offers, gallery };
}
