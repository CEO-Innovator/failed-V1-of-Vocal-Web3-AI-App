import React from 'react';
import { FreePlan } from './plans/FreePlan';
import { BetaPlan } from './plans/BetaPlan';
import { AlphaPlan } from './plans/AlphaPlan';

export const PricingPlans: React.FC = () => {
  return (
    <div className="section-wide">
      <h2 className="section-title">Pricing Plans</h2>
      <div className="grid-responsive">
        <FreePlan />
        <BetaPlan />
        <AlphaPlan />
      </div>
    </div>
  );
};
