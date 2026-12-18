import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Preloader } from '@/components/Preloader';
import { StickyBookButton } from '@/components/StickyBookButton';
import { ConsentBanner } from '@/components/ConsentBanner';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { DoctorPage } from '@/pages/DoctorPage';
import { TherapiesHubPage } from '@/pages/TherapiesHubPage';
import { ConditionPage } from '@/pages/ConditionPage';
import { AestheticsPage } from '@/pages/AestheticsPage';
import { GeneticsPage } from '@/pages/GeneticsPage';
import { DayCarePage } from '@/pages/DayCarePage';
import { WhyRegenmPage } from '@/pages/WhyRegenmPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { StoriesPage } from '@/pages/StoriesPage';
import { BlogPage } from '@/pages/BlogPage';
import { BlogPostPage } from '@/pages/BlogPostPage';
import { FaqsPage } from '@/pages/FaqsPage';
import { BookPage } from '@/pages/BookPage';
import { ContactPage } from '@/pages/ContactPage';
import { LegalPage } from '@/pages/LegalPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { useLenis, scrollToTop } from '@/hooks/useLenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { CONDITIONS } from '@/lib/content';

import AdminApp from '@/admin/AdminApp';

function AnimatedRoutes() {
  const location = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    scrollToTop();
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: reduced ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduced ? 0 : -10 }}
        transition={{ duration: reduced ? 0.15 : 0.35, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/dr-vijay-bhaskar" element={<DoctorPage />} />
          <Route path="/therapies" element={<TherapiesHubPage />} />
          {CONDITIONS.map((c) => (
            <Route key={c.slug} path={`/conditions/${c.slug}`} element={<ConditionPage />} />
          ))}
          <Route path="/aesthetics" element={<AestheticsPage />} />
          <Route path="/genetics" element={<GeneticsPage />} />
          <Route path="/day-care" element={<DayCarePage />} />
          <Route path="/why-regenm" element={<WhyRegenmPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/patient-stories" element={<StoriesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<LegalPage page="privacy-policy" />} />
          <Route path="/terms" element={<LegalPage page="terms" />} />
          <Route path="/medical-disclaimer" element={<LegalPage page="medical-disclaimer" />} />
          <Route path="/admin/*" element={<AdminApp />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  useLenis();

  return (
    <BrowserRouter>
      <Preloader />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-maroon-600 focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <Header />
      <div id="main-content">
        <AnimatedRoutes />
      </div>
      <Footer />
      <StickyBookButton />
      <ConsentBanner />
    </BrowserRouter>
  );
}
