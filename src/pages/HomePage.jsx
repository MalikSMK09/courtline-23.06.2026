import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import FacilitiesSection from '../components/sections/FacilitiesSection';
import CourtsSection from '../components/sections/CourtsSection';
import PricingSection from '../components/sections/PricingSection';
import GallerySection from '../components/sections/GallerySection';
import ReviewsSection from '../components/sections/ReviewsSection';
import RulesSection from '../components/sections/RulesSection';
import ContactSection from '../components/sections/ContactSection';
import {
  clearHashFromUrl,
  ensureHomeScroll,
  isPageReload,
  scrollToHome,
} from '../utils/scrollHome';

export default function HomePage() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (isPageReload()) {
      clearHashFromUrl();
      ensureHomeScroll();
      return undefined;
    }

    if (!location.hash) {
      ensureHomeScroll();
      return undefined;
    }

    // Hash scroll only for in-app navigation (nav links), not browser refresh.
    if (navigationType === 'POP') {
      clearHashFromUrl();
      scrollToHome();
      return undefined;
    }

    const id = location.hash.slice(1);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);

    return () => window.clearTimeout(timer);
  }, [location.hash, location.pathname, navigationType]);

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <FacilitiesSection />
      <CourtsSection />
      <PricingSection />
      <GallerySection />
      <RulesSection />
      <ReviewsSection />
      <ContactSection />
    </main>
  );
}
