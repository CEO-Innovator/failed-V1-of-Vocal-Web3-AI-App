import React from 'react';
import { motion } from 'framer-motion';
import { Check, Phone, Mail } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const alphaPlan = {
  name: 'Alpha Version Access',
  price: 'Coming Soon',
  period: 'Monthly',
  description: 'Complete voice-first Web3 platform with unlimited commands and advanced features',
  features: [
    { name: 'Unlimited voice commands', included: true },
    { name: 'Advanced Web3 analytics automation', included: true },
    { name: 'Complete wallet integration', included: true },
    { name: 'Real-time cross-chain transactions', included: true },
    { name: 'Ultimate voice-first trading platform', included: true },
    { name: 'Complete Web3 voice ecosystem', included: true },
    { name: 'Priority voice processing', included: true },
    { name: 'Custom voice commands', included: true }
  ],
  highlighted: true
};

const freeBetaPlan = {
  name: 'FREE Beta Access',
  price: 'FREE',
  period: 'Beta Program',
  description: 'Limited beta access to voice-command Web3 platform',
  features: [
    { name: '10 minutes weekly usage', included: true },
    { name: 'Unique phone verification', included: true },
    { name: 'Human-like voice quality', included: true },
    { name: 'Real-time CoinGecko integration', included: true },
    { name: 'Instant email delivery', included: true },
    { name: 'Limited to 10 beta users', included: true, highlight: true }
  ],
  highlighted: false
};

export const PricingPage: React.FC = () => {
  const { signupCount, isWaitlist } = useAuth();
  const remainingSpots = Math.max(0, 10 - signupCount);

  return (
    <div className="px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-montserrat font-600 text-white mb-6">
          Vocal Web3 Pricing | Ultimate Voice-First Platform
        </h1>
        <p className="text-lg text-white/80 font-montserrat max-w-2xl mx-auto">
          Experience revolutionary voice-command Web3 platform with exclusive access opportunities.
        </p>
      </motion.div>

      {/* Current FREE Beta or Waitlist */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-16 max-w-md mx-auto"
      >
        <div className={`backdrop-blur-sm p-8 rounded-xl border transform scale-105 ${
          isWaitlist ? 'bg-white/10 border-white/20' : 'bg-white/20 border-white/50'
        }`}>
          <div className="text-center mb-4">
            <span className={`px-4 py-1 rounded-full text-sm font-montserrat font-500 ${
              isWaitlist ? 'bg-white/20 text-white' : 'bg-[#FFEB3B] text-black'
            }`}>
              {isWaitlist ? 'Waitlist Only' : `${remainingSpots} Spots Left`}
            </span>
          </div>
          
          <div className="text-center mb-8">
            <h3 className="text-2xl font-montserrat font-600 text-white mb-2">
              {freeBetaPlan.name}
            </h3>
            <div className="mb-4">
              <span className="text-4xl font-montserrat font-600 text-white">
                {freeBetaPlan.price}
              </span>
              <span className="text-white/80 font-montserrat ml-2">
                {freeBetaPlan.period}
              </span>
            </div>
            <p className="text-white/80 font-montserrat text-sm">
              {freeBetaPlan.description}
            </p>
          </div>

          <ul className="space-y-3 mb-8">
            {freeBetaPlan.features.map((feature, featureIndex) => (
              <li key={featureIndex} className="flex items-center">
                <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                <span className={`font-montserrat text-sm ${
                  feature.highlight ? 'text-[#FFEB3B] font-600' : 'text-white'
                }`}>
                  {feature.name}
                </span>
              </li>
            ))}
          </ul>

          <button className="w-full bg-black text-white py-3 rounded-lg font-montserrat font-500 transition-all duration-200 hover:bg-gray-800 mb-4">
            <Link to="/auth/wallet" className="block">
              {isWaitlist ? 'Join Waitlist' : 'Access FREE Beta'}
            </Link>
          </button>
          
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center text-white/80 font-montserrat text-sm">
              <Mail className="w-4 h-4 mr-2" />
              giulianoaibot@gmail.com
            </div>
            <div className="flex items-center justify-center text-white/80 font-montserrat text-sm">
              <Phone className="w-4 h-4 mr-2" />
              +447437704827
            </div>
          </div>
        </div>
      </motion.div>

      {/* Alpha Version */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-montserrat font-600 text-white text-center mb-12">
          Alpha Version Access
        </h2>
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-montserrat font-600 text-white mb-2">
                {alphaPlan.name}
              </h3>
              <div className="mb-4">
                <span className="text-4xl font-montserrat font-600 text-white">
                  {alphaPlan.price}
                </span>
                <span className="text-white/80 font-montserrat ml-2">
                  {alphaPlan.period}
                </span>
              </div>
              <p className="text-white/80 font-montserrat text-sm">
                {alphaPlan.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-3 mb-8">
              {alphaPlan.features.map((feature, featureIndex) => (
                <div key={featureIndex} className="flex items-center">
                  <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                  <span className="font-montserrat text-sm text-white">
                    {feature.name}
                  </span>
                </div>
              ))}
            </div>

            <button className="w-full bg-black text-white py-3 rounded-lg font-montserrat font-500 transition-all duration-200 hover:bg-gray-800">
              Join Alpha Waitlist
            </button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-center bg-[#FFEB3B]/10 backdrop-blur-sm p-8 rounded-xl border border-[#FFEB3B]/30"
      >
        <h2 className="text-3xl font-montserrat font-600 text-[#FFEB3B] mb-6">
          Questions About Voice-First Web3?
        </h2>
        <p className="text-white/80 font-montserrat mb-8">
          Contact Giuliano Agentic Team for exclusive access to revolutionary voice-first Web3 platform.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
          <div className="flex items-center text-white/80 font-montserrat">
            <Mail className="w-5 h-5 mr-2" />
            giulianoaibot@gmail.com
          </div>
          <div className="flex items-center text-white/80 font-montserrat">
            <Phone className="w-5 h-5 mr-2" />
            +447437704827
          </div>
        </div>
        <button className="bg-black text-white px-8 py-4 rounded-lg font-montserrat font-500 text-lg hover:bg-gray-800 transition-all duration-200 transform hover:scale-105">
          Connect with Vocal Web3 Team
        </button>
      </motion.div>
    </div>
  );
};