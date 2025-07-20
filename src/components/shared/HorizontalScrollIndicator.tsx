/**
 * GSAP-Native Horizontal Scroll Progress Indicator
 * Why: Provides visual feedback for horizontal scroll progress
 * How: Uses CSS custom properties updated by GSAP ScrollTrigger
 */

import React from 'react';

export const HorizontalScrollIndicator: React.FC = () => {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none">
      <div className="bg-black/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
        <div className="flex items-center space-x-3">
          <div className="w-2 h-2 bg-white/40 rounded-full"></div>
          <div 
            className="h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full transition-all duration-300 ease-out"
            style={{
              width: `calc(var(--scroll-progress, 0) * 7.5rem)`,
              minWidth: '0.25rem'
            }}
          ></div>
          <div className="w-2 h-2 bg-white/40 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};