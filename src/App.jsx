import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import MobileBottomNav from './components/MobileBottomNav';
import Navbar from './components/Navbar';
import { defaultBrand, useMenuResource } from './hooks/useMenuData';
import AboutPage from './pages/AboutPage';
import CombosPage from './pages/CombosPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import MenuHomePage from './pages/MenuHomePage';
import OffersPage from './pages/OffersPage';
import { getBrandSettings } from './services/menuService';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { data: brand } = useMenuResource(() => defaultBrand, getBrandSettings, 'brand_settings');

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar brand={brand} />
      <Routes>
        <Route path="/" element={<MenuHomePage />} />
        <Route path="/combos" element={<CombosPage />} />
        <Route path="/offers" element={<OffersPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <MobileBottomNav />
    </BrowserRouter>
  );
}
