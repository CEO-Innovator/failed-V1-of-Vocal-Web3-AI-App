import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { HowItWorks } from '../components/sections/HowItWorks';
import { AssetsSwaps } from '../components/sections/AssetsSwaps';
import { SecurityResponsibility } from '../components/sections/SecurityResponsibility';
import { BannedActivities } from '../components/sections/BannedActivities';
import { PricingPlans } from '../components/sections/PricingPlans';
import { Roadmap } from '../components/sections/Roadmap';
import { AboutUs } from '../components/sections/AboutUs';
import { CTA } from '../components/sections/CTA';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#2245C1]">
      <HeroSection />
      <HowItWorks />
      <AssetsSwaps />
      <SecurityResponsibility />
      <BannedActivities />
      <PricingPlans />
      <Roadmap />
      <AboutUs />
      <CTA />
    </div>
  );
};
