import React from 'react';
import { HeroSection } from '../components/sections/herosection';
import { HowItWorks } from '../components/sections/howitworks';
import { SupportedFeatures } from '../components/sections/SupportedFeatures';
import { SecurityCompliance } from '../components/sections/SecurityCompliance';
import { PricingPlans } from '../components/sections/pricingplans';

export const HomePage: React.FC = () => {
  return (
    <div className="page-container">
      <HeroSection />
      <HowItWorks />
      <SupportedFeatures />
      <SecurityCompliance />
      <PricingPlans />
    </div>
  );
};