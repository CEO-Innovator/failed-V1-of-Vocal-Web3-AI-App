import React, { useState, useEffect } from 'react';
import { textContent } from '../../content/text';
import { TokenUSDT, TokenUSDC, TokenETH } from '@web3icons/react';

export const HeroSection: React.FC = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % textContent.hero.rotatingTexts.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-wide">
      <div className="hero-container glass">
        <h1 className="title-hero mb-6">
          {textContent.hero.mainTitle}
        </h1>
        
        <div className="mb-6">
          <p className="text-cyan text-cyan-body">
            {textContent.hero.rotatingTexts[currentTextIndex]}
          </p>
        </div>
        
        <div className="mb-6 flex justify-center gap-4">
          <TokenUSDT className="w-8 h-8 text-cyan" />
          <TokenUSDC className="w-8 h-8 text-cyan" />
          <TokenETH className="w-8 h-8 text-cyan" />
        </div>
        
        <p className="text-body mb-8">
          {textContent.hero.subtitle}
        </p>
        
        <button className="pricing-button pricing-button-primary mx-auto">
          {textContent.hero.ctaButton}
        </button>
      </div>
    </section>
  );
};