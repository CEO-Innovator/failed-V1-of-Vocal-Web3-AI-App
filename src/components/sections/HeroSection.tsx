import React, { useState, useEffect } from 'react';

export const HeroSection: React.FC = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const texts = [
    "Voice-First Web3 AI Banking",
    "Secure Crypto Transactions",
    "Interface-Less Trading",
    "Smart Contract Powered"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <div className="relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            <span className="block">Vocal Web3 AI</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              {texts[currentTextIndex]}
            </span>
          </h1>
          <p className="text-xl text-white mb-8 max-w-4xl mx-auto">
            A non-custodial, voice-first Web3 AI banker that lets you buy, sell & swap crypto in the fastest, interface-less way possible on Web3 over a phone call.
          </p>
          <div className="flex justify-center items-center mb-12">
            <button
              className="bg-white hover:bg-gray-100 text-black px-8 py-4 rounded-lg font-bold transition-all duration-300"
            >
              Sign up for free now
            </button>
          </div>
          <p className="text-base text-cyan-400 max-w-[600px] mx-auto">
            Presented by <span className="text-white font-semibold">Giuliano Agentic Innovators</span>
          </p>
        </div>
      </div>
    </div>
  );
};
