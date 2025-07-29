import React from 'react';
import { DollarSign, ArrowRight, Zap, Clock, Shield } from 'lucide-react';
import { FeatureItem } from './features/FeatureItem';
import { textContent } from '../../content/text';

export const AssetsSwaps: React.FC = () => {
  const icons = [
    <DollarSign className="w-6 h-6" />,
    <ArrowRight className="w-6 h-6" />,
    <Zap className="w-6 h-6" />,
    <Clock className="w-6 h-6" />,
    <Shield className="w-6 h-6" />
  ];

  return (
    <div className="section-wide">
      <div className="card-responsive">
        <h2 className="section-title">{textContent.assetsSwaps.title}</h2>
        <div className="grid-responsive">
          {textContent.assetsSwaps.features.map((feature, index) => (
            <FeatureItem 
              key={feature.title}
              icon={icons[index]} 
              title={feature.title} 
              description={feature.description} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};
