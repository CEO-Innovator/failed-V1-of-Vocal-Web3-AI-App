import React from 'react';
import { Ban } from 'lucide-react';

export const BannedActivities: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid gap-8">
        <div className="bg-[#2245C1] rounded-2xl p-8 shadow-2xl" style={{fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', maxWidth: 'clamp(300px, 50vw, 600px)', margin: '0 auto'}}>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-white rounded-lg p-2">
              <Ban className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-3xl font-bold text-white">Banned Activities</h2>
          </div>
          <p className="text-white leading-relaxed">
            We've banned the use of our services for high-risk activities like <span className="text-cyan-400 font-semibold">Interest-based DeFi protocols</span>, <span className="text-cyan-400 font-semibold">NFT trading</span>, and <span className="text-cyan-400 font-semibold">signal trading</span>.</p>
        </div>
        <div className="bg-[#2245C1] rounded-2xl p-8 shadow-2xl" style={{fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', maxWidth: 'clamp(300px, 50vw, 600px)', margin: '0 auto'}}>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-white rounded-lg p-2">
              <svg className="w-8 h-8 text-black" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.56802 3H5.25C4.00736 3 3 4.00736 3 5.25V9.56802M14.432 21H18.75C19.9926 21 21 19.9926 21 18.75V14.432M12 7.5L17.1865 12.6865C17.581 13.081 17.581 13.7273 17.1865 14.1218C16.792 14.5163 16.1457 14.5163 15.7512 14.1218L10.5647 8.93529C10.1702 8.54079 10.1702 7.89451 10.5647 7.5C10.9592 7.1055 11.6055 7.1055 12 7.5ZM5.25 14.25H5.25C4.00736 14.25 3 15.2574 3 16.5V18.75C3 19.9926 4.00736 21 5.25 21H7.5C8.74264 21 9.75 19.9926 9.75 18.75V18.75C9.75 17.5074 8.74264 16.5 7.5 16.5H5.25C4.00736 16.5 3 17.5074 3 18.75H5.25ZM14.25 5.25H18.75C19.9926 5.25 21 6.25736 21 7.5V9.75C21 10.9926 19.9926 12 18.75 12H16.5C15.2574 12 14 10.9926 14 9.75V9.75C14 8.50736 15.2574 7.5 16.5 7.5H18.75V5.25H14.25ZM3 5.25V9.75H5.25H7.5C8.74264 9.75 9.75 8.74264 9.75 7.5V7.5C9.75 6.25736 8.74264 5.25 7.5 5.25H5.25V3C4.00736 3 3 4.00736 3 5.25ZM18.75 21C19.9926 21 21 19.9926 21 18.75V14.25H18.75H16.5C15.2574 14.25 14 15.2574 14 16.5V16.5C14 17.7426 15.2574 18.75 16.5 18.75H18.75V21Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/></svg>
            </div>
            <h2 className="text-3xl font-bold text-white">Our Mission</h2>
          </div>
          <p className="text-white leading-relaxed">
            Our Focus is on serious stable decision makers demographic with no financial Gambling intentions, who value secure, faster assets access with the intentions of day to day transacting via our upcoming Web3 Debit Cards in physical locations around the World as well as Long Term Token holders that are in need of faster assets management in case of Emergency scenarios.<br />
We don't encourage or provide high risk financial advices
          </p>
        </div>
      </div>
    </div>
  );
};