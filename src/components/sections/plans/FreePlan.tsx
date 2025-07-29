import React from 'react';
import { CheckCircle } from 'lucide-react';

export const FreePlan: React.FC = () => {
  return (
    <div className="card-responsive">
      <h3 className="title-subtitle">Free Plan</h3>
      <p className="text-cyan font-semibold mb-6">Pay-as-you-go</p>
      <ul className="space-y-3 mb-8">
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Limited daily access to chat with your Vocal Web3 AI researcher.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Rent a phone number at $10/month.</span>
        </li>
        <li className="flex items-start gap-3">
          <div className="icon rounded-lg flex-shrink-0">
            <CheckCircle className="w-5 h-5" />
          </div>
          <span className="section-text">Pre-pay call credits at $0.50 per minute.</span>
        </li>
      </ul>
    </div>
  );
};
