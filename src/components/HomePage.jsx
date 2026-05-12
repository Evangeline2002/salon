import React from 'react';
import HipstyleNavbar from './HipstyleNavbar';
import HipstyleHero from './HipstyleHero';
import HipstyleServices from './HipstyleServices';
import PricingSection from './PricingSection';
import TestimonialSection from './TestimonialSection';
import AppointmentSection from './AppointmentSection';
import HipstyleFooter from './HipstyleFooter';

const HomePage = () => {
  return (
    <>
      <HipstyleNavbar />
      <main>
        <HipstyleHero />
        <HipstyleServices />
        <PricingSection />
        <TestimonialSection />
        <AppointmentSection />
      </main>
      <HipstyleFooter />
    </>
  );
};

export default HomePage;
