import React from 'react';

export const FeatureItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => {
  return (
    <div className="flex items-start gap-3">
      <div className="icon rounded-lg flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="title-subtitle mb-2">{title}</h3>
        <p className="section-text">{description}</p>
      </div>
    </div>
  );
};
