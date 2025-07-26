import React from 'react';

export const CTA: React.FC = () => {
  return (
    <div className="bg-[#2245C1] py-16">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-4">
          Ready to Experience Voice-First Web3?
        </h2>
        <p className="text-xl text-white mb-8">
          
        </p>
        <div className="flex justify-center">
          <button
            className="bg-white text-black px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center"
          >
            Sign up for free now
          </button>
        </div>
      </div>
    </div>
  );
};