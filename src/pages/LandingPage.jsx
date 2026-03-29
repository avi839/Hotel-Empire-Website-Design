import React from 'react';
import HeroV2 from '../components/HeroV2';
import AboutV2 from '../components/AboutV2';
import AdvancedStoryTelling from '../components/AdvancedStoryTelling';
import ScrollRevealText from '../components/ScrollRevealText';
import LegacyTimeline from '../components/LegacyTimeline';
import SignatureArt from '../components/SignatureArt';
import FullMenu from '../components/FullMenu';
import ServicesV2 from '../components/ServicesV2';
import BookingSection from '../components/BookingSection';
import ReviewsV2 from '../components/ReviewsV2';
import InfoFooter from '../components/InfoFooter';

const LandingPage = () => {
  return (
    <main style={{ backgroundColor: 'var(--bg-color)' }}>
      <HeroV2 />
      <AdvancedStoryTelling />
      <ScrollRevealText text="Crafting late-night feasts for weary travelers. An unforgettable experience of spice, fire, and tradition." />
      <AboutV2 />
      <LegacyTimeline />
      <SignatureArt />
      <FullMenu />
      <ServicesV2 />
      <BookingSection />
      <ReviewsV2 />
      <InfoFooter />
    </main>
  );
};
export default LandingPage;
