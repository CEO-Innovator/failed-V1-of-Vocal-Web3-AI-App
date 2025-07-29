import React from 'react';
import { textContent } from '../../content/text';

export const CTA: React.FC = () => {
  return (
    <div className="section-wide">
      <div className="hero-container">
        <h2 className="title-subtitle">
          {textContent.cta.title}
        </h2>
        <p className="section-text">
          {textContent.cta.description}
        </p>
        <div className="flex justify-center">
          <button>
            {textContent.cta.button}
          </button>
        </div>
      </div>
    </div>
  );
};
