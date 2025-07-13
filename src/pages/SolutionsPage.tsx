import React from 'react';
import { motion } from 'framer-motion';
import { Users, Zap, Phone, Mail } from 'lucide-react';

const currentSolutions = [
  {
    icon: Users,
    title: 'Beginner-Friendly Crypto Access',
    description: 'Voice-first learning eliminates technical barriers with real-time guidance.',
    features: ['Voice-first crypto education', 'Technical barrier elimination', 'Real-time guidance'],
    status: 'Available in FREE Beta'
  },
  {
    icon: Zap,
    title: 'Real-Time Market Intelligence',
    description: 'Voice-activated CoinGecko data with instant email delivery.',
    features: ['Live CoinGecko integration', 'Email delivery automation', 'Human-like voice AI'],
    status: 'Available in FREE Beta'
  }
];

const alphaSolutions = [
  {
    icon: Phone,
    title: 'Complete Voice-First Ecosystem',
    description: 'Ultimate voice-command experience for all Web3 interactions.',
    features: ['Voice wallet integration', 'DeFi voice commands', 'Cross-chain voice trading'],
    status: 'Alpha Version'
  }
];

export const SolutionsPage: React.FC = () => {
  return (
    <div className="px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-montserrat font-600 text-white mb-6">
          Vocal Web3 Solutions | Ultimate Voice-First Platform
        </h1>
        <p className="text-lg text-white/80 font-montserrat max-w-2xl mx-auto">
          Complete voice-command solutions for advanced Web3 users with revolutionary accessibility.
        </p>
      </motion.div>

      {/* Current Solutions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-montserrat font-600 text-white text-center mb-12">
          Current Solutions
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {currentSolutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <solution.icon className="w-10 h-10 text-white mr-3" />
                <div>
                  <h3 className="text-lg font-montserrat font-600 text-white mb-1">
                    {solution.title}
                  </h3>
                  <p className="text-white/80 font-montserrat text-sm">
                    {solution.description}
                  </p>
                </div>
              </div>
              
              <ul className="space-y-2 mb-4">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-white/70 font-montserrat text-sm">
                    <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center justify-between">
                <span className="text-white font-montserrat font-600 text-sm">
                  {solution.status}
                </span>
                <button className="bg-black text-white px-4 py-2 rounded-lg font-montserrat font-500 text-sm hover:bg-gray-800 transition-colors">
                  Try Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Alpha Solutions */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-montserrat font-600 text-white text-center mb-12">
          Alpha Version Solutions
        </h2>
        <div className="grid md:grid-cols-1 gap-6">
          {alphaSolutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 max-w-2xl mx-auto"
            >
              <div className="flex items-center mb-4">
                <solution.icon className="w-10 h-10 text-white mr-3" />
                <div>
                  <h3 className="text-lg font-montserrat font-600 text-white mb-1">
                    {solution.title}
                  </h3>
                  <p className="text-white/80 font-montserrat text-sm">
                    {solution.description}
                  </p>
                </div>
              </div>
              
              <ul className="space-y-2 mb-4">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-white/70 font-montserrat text-sm">
                    <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="text-center">
                <span className="text-white font-montserrat font-600 text-sm">
                  {solution.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Vision Statement */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20 text-center"
      >
        <h2 className="text-3xl font-montserrat font-600 text-white mb-6">
          Our Vision
        </h2>
        <div className="space-y-3 mb-8">
          <p className="text-white/90 font-montserrat">
            "Beginners starting with Vocal Web3 will never experience crypto struggles"
          </p>
          <p className="text-white/90 font-montserrat">
            "Ultimate voice-first experience eliminates learning curve"
          </p>
          <p className="text-white/90 font-montserrat">
            "Advanced AI simplifies complex Web3 interactions"
          </p>
        </div>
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
          Join Voice-First Revolution
        </button>
      </motion.div>
    </div>
  );
};