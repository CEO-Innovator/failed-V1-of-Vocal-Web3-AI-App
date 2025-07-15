import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Mail, Clock, Users, Zap, Phone } from 'lucide-react';
import { Helmet } from 'react-helmet';

const currentFeatures = [
  {
    icon: Mic,
    title: 'Real-Time CoinGecko Voice',
    description: 'Ultimate voice-activated crypto data with advanced AI processing.',
    benefits: ['Real-time CoinGecko integration', 'Human-like conversation', '99.9% voice accuracy']
  },
  {
    icon: Users,
    title: 'Human-Like VIP Quality',
    description: 'Advanced AI agent with premium voice experience.',
    benefits: ['Premium voice synthesis', 'Natural language processing', 'Context-aware responses']
  },
  {
    icon: Mail,
    title: 'Instant Email Delivery',
    description: 'Seamless data delivery via voice commands.',
    benefits: ['Automated email reports', 'Instant delivery system', 'Formatted data presentation']
  },
  {
    icon: Clock,
    title: 'FREE Beta Access',
    description: '10 minutes weekly per unique phone number.',
    benefits: ['Weekly allocation', 'Phone verification', 'VIP beta status']
  }
];

const alphaBetaFeatures = [
  {
    icon: Zap,
    title: 'Web3 Analytics Automation',
    description: 'Real-time automated portfolio analysis with voice insights.',
    benefits: ['Portfolio automation', 'Voice-command insights', 'Performance tracking']
  },
  {
    icon: Phone,
    title: 'LiveChat AI Wallet Integration',
    description: 'Direct voice commands to MetaMask with cross-chain support.',
    benefits: ['MetaMask integration', 'Cross-chain support', 'Voice transaction execution']
  }
];

export const FeaturesPage: React.FC = () => {
  return (
    <div className="px-8 py-12">
      <Helmet>
        <title>Advanced Voice-First Web3 Features - Vocal AI Crypto Assistant</title>
        <meta name="description" content="Discover revolutionary voice-activated crypto tools and AI features for easy Web3 management." />
        <meta name="keywords" content="voice crypto features, AI wallet tools, Web3 voice commands" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-montserrat font-600 text-white mb-6">
          Vocal Web3 Features | Ultimate Voice-First Platform
        </h1>
        <p className="text-base sm:text-lg text-white/80 font-montserrat max-w-2xl mx-auto overflow-hidden">
          Advanced voice-command features for ultimate Web3 control with real-time CoinGecko integration.
        </p>
      </motion.div>

      {/* Current Beta Features */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-16"
      >
        <h2 className="text-xl sm:text-2xl md:text-xl sm:text-2xl md:text-3xl font-montserrat font-600 text-white text-center mb-12">
          Current Beta Features
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {currentFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 group"
            >
              <div className="mb-4">
                <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white mb-3 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-base sm:text-base sm:text-lg font-montserrat font-600 text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/80 font-montserrat text-xs sm:text-sm mb-3 overflow-hidden">
                  {feature.description}
                </p>
              </div>
              
              <ul className="space-y-2">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center text-white/70 font-montserrat text-xs sm:text-sm">
                    <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Alpha Version Features */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-montserrat font-600 text-white text-center mb-12">
          Alpha Version Features
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {alphaBetaFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 group"
            >
              <div className="mb-4">
                <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white mb-3 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-lg font-montserrat font-600 text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/80 font-montserrat text-xs sm:text-sm mb-3 overflow-hidden">
                  {feature.description}
                </p>
              </div>
              
              <ul className="space-y-2">
                {feature.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="flex items-center text-white/70 font-montserrat text-xs sm:text-sm">
                    <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-center bg-[#FFEB3B]/10 backdrop-blur-sm p-8 rounded-xl border border-[#FFEB3B]/30"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-montserrat font-600 text-[#FFEB3B] mb-6">
          Ready for Voice-First Web3?
        </h2>
        <p className="text-white/80 font-montserrat mb-8 text-base sm:text-lg overflow-hidden">
          Join the ultimate voice-first Web3 revolution with exclusive access to advanced features.
        </p>
        <button className="bg-black text-white px-8 py-4 rounded-lg font-montserrat font-500 text-lg hover:bg-gray-800 transition-all duration-200 transform hover:scale-105">
          Access Voice-First Features
        </button>
      </motion.div>
    </div>
  );
};