import React from 'react';
import { UserPlus, BookOpen, Link, Phone } from 'lucide-react';
import { textContent } from '../../content/text';

const stepIcons = [UserPlus, BookOpen, Link, Phone];

export const HowItWorks: React.FC = () => {
  return (
    <section className="section-wide">
      <h2 className="section-title">{textContent.howItWorks.title}</h2>
      
      <div className="grid-responsive">
        {textContent.howItWorks.steps.map((step, index) => {
          const IconComponent = stepIcons[index];
          return (
            <div key={index} className="card-responsive glass text-center">
              <div className="icon w-16 h-16 mx-auto mb-4">
                <IconComponent size={24} />
              </div>
              <h3 className="text-2xl font-bold title-subtitle mb-3">{step.title}</h3>
              <p className="section-text">{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};