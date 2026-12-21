import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import MobileBottomNav from './components/MobileBottomNav';
import Navbar from './components/Navbar';
import { useMenuResource } from './hooks/useMenuData';
import AboutPage from './pages/AboutPage';
import CombosPage from './pages/CombosPage';
import ContactPage from './pages/ContactPage';
import GalleryPage from './pages/GalleryPage';
import MenuHomePage from './pages/MenuHomePage';
import OffersPage from './pages/OffersPage';
import { defaultBrand, getBrandSettings } from './services/menuService';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { data: brand } = useMenuResource(defaultBrand, getBrandSettings);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar brand={brand} />
      <Routes>
        <Route path="/" element={<MenuHomePage brand={brand} />} />
        <Route path="/combos" element={<CombosPage brand={brand} />} />
        <Route path="/offers" element={<OffersPage brand={brand} />} />
        <Route path="/gallery" element={<GalleryPage brand={brand} />} />
        <Route path="/about" element={<AboutPage brand={brand} />} />
        <Route path="/contact" element={<ContactPage brand={brand} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <MobileBottomNav />
    </BrowserRouter>
  );
}
