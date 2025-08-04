import React from 'react';
import { Check } from 'lucide-react';
import { textContent } from '../../content/text';

export const PricingPlans: React.FC = () => {
  return (
    <section className="section-wide">
      <h2 className="section-title">{textContent.pricingPlans.title}</h2>
      
      <div className="grid-responsive">
        {/* Free Plan */}
        <div className="pricing-card glass">
          <div className="pricing-header">
            <h3 className="pricing-title">{textContent.pricingPlans.freePlan.title}</h3>
            <div className="pricing-price">{textContent.pricingPlans.freePlan.price}</div>
          </div>
          
          <div className="pricing-features">
            {textContent.pricingPlans.freePlan.features.map((feature, index) => (
              <div key={index} className="pricing-feature">
                <Check size={16} className="pricing-check" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
          
          <button className="pricing-button pricing-button-secondary">
            {textContent.buttons.getStarted}
          </button>
        </div>

        {/* Alpha Plan */}
        <div className="pricing-card pricing-card-featured glass">
          <div className="pricing-badge" style={{background: 'var(--color-cyan-blue)', color: 'var(--color-white)'}}>
            {textContent.pricingPlans.alphaPlan.badge}
          </div>
          
          <div className="pricing-header">
            <h3 className="pricing-title">{textContent.pricingPlans.alphaPlan.title}</h3>
            <div className="pricing-price">{textContent.pricingPlans.alphaPlan.price}</div>
          </div>
          
          <div className="pricing-features">
            {textContent.pricingPlans.alphaPlan.features.map((feature, index) => (
              <div key={index} className="pricing-feature">
                <Check size={16} className="pricing-check" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
          
          <p className="pricing-note">{textContent.pricingPlans.alphaPlan.note}</p>
          
          <button className="pricing-button pricing-button-primary">
            {textContent.buttons.alphaConnect}
          </button>
        </div>
      </div>
    </section>
  );
};