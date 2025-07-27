import React from 'react';

export const FeatureItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => {
  return (
    <div className="flex items-start gap-3">
      <div className="bg-white rounded-lg p-2 flex-shrink-0 mt-1">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
        <p className="text-white">{description}</p>
      </div>
    </div>
  );
};
