import React from 'react';
import { CheckCircle } from 'lucide-react';

export const FreePlan: React.FC = () => {
  return (
    <div className="bg-[#0A2540] rounded-2xl p-8">
      <h3 className="text-2xl font-bold text-white mb-4">Free Plan</h3>
      <p className="text-cyan-400 text-lg font-semibold mb-6">Pay-as-you-go</p>
      <ul className="space-y-3 mb-8">
        <li className="flex items-start gap-3">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          <span className="text-white">Limited daily access to chat with your Vocal Web3 AI researcher.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          <span className="text-white">Rent a phone number at $10/month.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="bg-white rounded-lg p-1 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-5 h-5 text-black" />
          </div>
          <span className="text-white">Pre-pay call credits at $0.50 per minute.</span>
        </li>
      </ul>
    </div>
  );
};
