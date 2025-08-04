import React from 'react';
import { Shield, Zap, Lock, CheckCircle } from 'lucide-react';
import { textContent } from '../../content/text';

const featureIcons = [CheckCircle, Zap, Lock, Shield];

export const SupportedFeatures: React.FC = () => {
  return (
    <section className="section-wide">
      <h2 className="section-title">{textContent.assetsSwaps.title}</h2>
      
      <div className="grid-responsive">
        {textContent.assetsSwaps.features.map((feature, index) => {
          const IconComponent = featureIcons[index];
          return (
            <div key={index} className="card-responsive glass text-center">
              <div className="icon w-16 h-16 mx-auto mb-4">
                <IconComponent size={24} />
              </div>
              <h3 className="title-subtitle mb-3">{feature.title}</h3>
              <p className="section-text">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};