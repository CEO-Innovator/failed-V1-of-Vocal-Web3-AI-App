import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mic, Mail, Users } from 'lucide-react';
import { Helmet } from 'react-helmet';

const steps = [
  {
    step: 1,
    icon: Users,
    title: 'Join FREE Beta',
    description: 'Sign up with unique phone number for revolutionary voice-first Web3 experience.',
    details: [
      'Unique phone verification',
      '10 minutes weekly allocation',
      'Limited to 10 beta users'
    ]
  },
  {
    step: 2,
    icon: Phone,
    title: 'Activate Voice Experience',
    description: 'Call Vocal Web3 platform for human-like VIP voice quality interaction.',
    details: [
      'Call dedicated number',
      'Human-like voice quality',
      'Voice-activated crypto requests'
    ]
  },
  {
    step: 3,
    icon: Mic,
    title: 'Voice-Command Data',
    description: 'AI agent retrieves live CoinGecko data through natural conversation.',
    details: [
      'Real-time CoinGecko integration',
      'Natural language processing',
      '99.9% voice recognition accuracy'
    ]
  },
  {
    step: 4,
    icon: Mail,
    title: 'Receive Market Intelligence',
    description: 'AI agent delivers instant email with cryptocurrency insights.',
    details: [
      'Automated email delivery',
      'Formatted market reports',
      'Real-time crypto insights'
    ]
  }
];

export const HowItWorksPage: React.FC = () => {
  return (
    <div className="px-8 py-12">
      <Helmet>
        <title>How Voice-First Web3 Works - Vocal AI Crypto Guide</title>
        <meta name="description" content="Step-by-step guide to using easy voice-activated crypto tools and AI assistant." />
        <meta name="keywords" content="how voice crypto app works, AI wallet guide, Web3 voice tutorial" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-montserrat font-600 text-white mb-6">
          How Vocal Web3 Works | Ultimate Voice-First Experience
        </h1>
        <p className="text-base sm:text-lg text-white/80 font-montserrat max-w-2xl mx-auto overflow-hidden">
          Simple 4-step process to access advanced voice-activated cryptocurrency data.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="flex items-center mb-12 last:mb-0"
          >
            <div className={`flex-1 ${index % 2 === 0 ? 'pr-8' : 'pl-8 order-2'}`}>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/20">
                <div className="flex items-center mb-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-black rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-montserrat font-600">
                      {step.step}
                    </span>
                  </div>
                  <step.icon className="w-4 h-4 sm:w-6 sm:h-6 text-white mr-3" />
                  <h3 className="text-lg sm:text-xl font-montserrat font-600 text-white">
                    {step.title}
                  </h3>
                </div>
                <p className="text-white/80 font-montserrat mb-4 text-xs sm:text-sm overflow-hidden">
                  {step.description}
                </p>
                <ul className="space-y-2">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-center text-white/70 font-montserrat text-xs sm:text-sm">
                      <div className="w-2 h-2 bg-white rounded-full mr-3 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className={`flex-shrink-0 ${index % 2 === 0 ? '' : 'order-1'}`}>
              <div className="w-4 h-4 bg-white rounded-full mx-8 relative">
                {index < steps.length - 1 && (
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-white/30" />
                )}
              </div>
            </div>
            
            {index % 2 !== 0 && <div className="flex-1" />}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="text-center mt-16 bg-[#FFEB3B]/10 backdrop-blur-sm p-8 rounded-xl border border-[#FFEB3B]/30"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-montserrat font-600 text-[#FFEB3B] mb-6">
          Ready for Voice-First Web3?
        </h2>
        <p className="text-white/80 font-montserrat mb-8 text-base sm:text-lg overflow-hidden">
          Join the ultimate voice-first Web3 revolution with advanced voice-activated cryptocurrency data.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8 flex-wrap">
          <div className="flex items-center text-white/80 font-montserrat">
            <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            giulianoaibot@gmail.com
          </div>
          <div className="flex items-center text-white/80 font-montserrat">
            <Phone className="w-5 h-5 mr-2" />
            +447437704827
          </div>
        </div>
        <button className="bg-black text-white px-8 py-4 rounded-lg font-montserrat font-500 text-base sm:text-lg hover:bg-gray-800 transition-all duration-200 transform hover:scale-105">
          Experience Revolutionary Beta
        </button>
      </motion.div>
    </div>
  );
};