import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import RFQModal from './components/RFQModal';
import PageMeta from './components/PageMeta';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
// import GalleryPage from './pages/GalleryPage';
// import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [isRFQOpen, setIsRFQOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMeta />
      <div className="min-h-screen flex flex-col bg-surface font-body-md text-on-surface antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed">
        <Header onOpenRFQ={() => setIsRFQOpen(true)} />

        <main className="w-full pt-[116px] bg-surface min-h-[calc(100vh-116px)] flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenRFQ={() => setIsRFQOpen(true)} />} />
            <Route path="/about-us" element={<AboutPage onOpenRFQ={() => setIsRFQOpen(true)} />} />
            <Route path="/products" element={<ProductsPage onOpenRFQ={() => setIsRFQOpen(true)} />} />
            {/* <Route path="/gallery" element={<GalleryPage onOpenRFQ={() => setIsRFQOpen(true)} />} /> */}
            <Route path="/testimonials" element={<Navigate to="/about-us#testimonials" replace />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="*" element={<HomePage onOpenRFQ={() => setIsRFQOpen(true)} />} />
          </Routes>
        </main>

        <Footer onOpenRFQ={() => setIsRFQOpen(true)} />

        <RFQModal isOpen={isRFQOpen} onClose={() => setIsRFQOpen(false)} />
      </div>
    </BrowserRouter>
  );
}

