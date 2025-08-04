import React from 'react';
import { Shield, Lock, Phone, AlertTriangle } from 'lucide-react';
import { textContent } from '../../content/text';

const featureIcons = [Shield, Lock, Phone, AlertTriangle];

export const SecurityCompliance: React.FC = () => {
  return (
    <section className="section-wide">
      <h2 className="section-title">{textContent.securityResponsibility.title}</h2>
      
      <div className="grid-responsive">
        {textContent.securityResponsibility.features.map((feature, index) => {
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