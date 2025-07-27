import React from 'react';
import { FreePlan } from './plans/FreePlan';
import { BetaPlan } from './plans/BetaPlan';
import { AlphaPlan } from './plans/AlphaPlan';

export const PricingPlans: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">Pricing Plans</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <FreePlan />
        <BetaPlan />
        <AlphaPlan />
      </div>
    </div>
  );
};
