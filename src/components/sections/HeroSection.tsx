import React, { useState, useEffect } from 'react';
import { textContent } from '../../content/text';

export const HeroSection: React.FC = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const texts = textContent.hero.rotatingTexts;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <div className="section-wide">
      <div className="hero-container">
        <div className="text-center mb-8">
          <div className="h-20 flex items-center justify-center">
            <p className="text-cyan-body mb-6 transition-opacity duration-500 ease-in-out">
              {texts[currentTextIndex]}
            </p>
          </div>
        </div>
        
        <h1 className="title-hero">
          {textContent.hero.mainTitle}
        </h1>
        
        <p className="section-text">
          {textContent.hero.subtitle}
        </p>
        
        <div className="flex justify-center">
          <button>
            {textContent.hero.ctaButton}
          </button>
        </div>
      </div>
    </div>
  );
};
