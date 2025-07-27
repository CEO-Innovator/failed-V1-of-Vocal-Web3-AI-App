import React from 'react';
import { User, Mail, Linkedin, Twitter, Youtube } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">About Us</h2>
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-[#0A2540] rounded-xl p-8 text-center">
          <div className="bg-white rounded-lg p-2 w-20 h-20 flex items-center justify-center mx-auto mb-4">
            <User className="w-16 h-16 text-black" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Giuliano Szarkezi</h3>
          <p className="text-cyan-400 font-semibold mb-4">CEO Founder</p>
          <p className="text-white">23YR Entrepreneur born in Czech Republic.</p>
        </div>
        <div className="bg-[#0A2540] rounded-xl p-8 text-center">
          <div className="bg-white rounded-lg p-2 w-20 h-20 flex items-center justify-center mx-auto mb-4">
            <User className="w-16 h-16 text-black" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Nasr Galal</h3>
          <p className="text-cyan-400 font-semibold mb-4">CTO Co Founder</p>
          <p className="text-white">Software Engineer born in Egypt.</p>
        </div>
      </div>
      
      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-6">Giuliano Agentic Innovators.</h3>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <div className="flex items-center gap-2 text-white">
            <Mail className="w-5 h-5" />
            <span>Contact us via Email at contact@vocalweb3.io.</span>
          </div>
        </div>
        <p className="text-white text-xl font-semibold mb-4">Follow us on:</p>
        <div className="flex gap-6 justify-center">
          <a href="#" className="text-white hover:text-cyan-400 transition-colors">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="#" className="text-white hover:text-cyan-400 transition-colors">
            <span className="text-2xl">𝕏</span>
          </a>
          <a href="#" className="text-white hover:text-cyan-400 transition-colors">
            <Youtube className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  );
};
