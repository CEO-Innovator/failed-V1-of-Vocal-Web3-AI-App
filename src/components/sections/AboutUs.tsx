import React from 'react';
import { Users, Target, Lightbulb } from 'lucide-react';
import { textContent } from '../../content/text';

export const AboutUs: React.FC = () => {
  const icons = [Users, Target, Lightbulb];
  
  return (
    <div className="section-wide">
      <h2 className="section-title">{textContent.aboutUs.title}</h2>
      <div className="grid-responsive">
        {textContent.aboutUs.sections.map((section, index) => {
          const IconComponent = icons[index];
          return (
            <div key={section.title} className="card-responsive">
              <div className="icon w-12 h-12 mb-4">
                <IconComponent className="w-8 h-8" />
              </div>
              <h3 className="title-subtitle">{section.title}</h3>
              <p className="section-text">
                {section.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
