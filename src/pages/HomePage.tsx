import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Mic, Mail, Phone, Clock, Users, Zap } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Helmet } from 'react-helmet';

export const HomePage: React.FC = () => {
  const { signupCount, isWaitlist } = useAuth();
  const remainingSpots = Math.max(0, 10 - signupCount);

  return (
    <div className="px-8 py-12 font-montserrat">
      <Helmet>
        <title>Best Voice-First Web3 App - Vocal AI Crypto Assistant</title>
        <meta name="description" content="Easy voice-activated crypto data and wallet management. Free beta access to revolutionary AI voice assistant for Web3." />
        <meta name="keywords" content="voice crypto app, AI wallet assistant, easy Web3 tools" />
      </Helmet>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-montserrat font-600 text-vocal-white mb-6 leading-tight">
          Ultimate Voice-First Web3
        </h1>
        <h2 className="text-xl sm:text-2xl font-montserrat font-500 text-vocal-white mb-6">
          Revolutionary FREE Beta
        </h2>
        <p className="text-base sm:text-lg text-vocal-white/90 mb-8 max-w-3xl mx-auto font-montserrat overflow-hidden">
          Voice-activated crypto data through human-like AI.
        </p>
        
        {/* Video Demo */}
        <div className="relative mb-8 max-w-3xl mx-auto">
          <div className="bg-black/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
            <div className="aspect-video bg-vocal-section rounded-xl flex items-center justify-center relative overflow-hidden">
              <div className="flex items-center space-x-4">
                <Mic className="text-vocal-white w-12 h-12 sm:w-16 sm:h-16 opacity-80" />
                <Play className="text-vocal-white w-16 h-16 opacity-80" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10" />
            </div>
          </div>
        </div>

        <div className="mb-4">
          <span className={`px-4 py-2 rounded-full text-sm font-montserrat font-500 ${
            isWaitlist ? 'bg-white/20 text-vocal-white' : 'bg-vocal-warning text-vocal-black'
          }`}>
            {isWaitlist ? 'Waitlist Only' : `${remainingSpots} Beta Spots`}
          </span>
        </div>

        <Link
          to="/auth/wallet"
          className="inline-block bg-vocal-black text-vocal-white px-8 py-4 rounded-lg font-montserrat font-500 text-lg hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          {isWaitlist ? 'Join Waitlist' : 'Access FREE Beta'}
        </Link>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-20"
      >
        <h2 className="text-2xl sm:text-2xl sm:text-3xl font-montserrat font-600 text-vocal-white text-center mb-12">
          Voice-Command Features
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Mic, title: 'Real-Time Voice', desc: 'Voice-activated crypto data' },
            { icon: Users, title: 'Human-Like AI', desc: 'Premium voice experience' },
            { icon: Mail, title: 'Email Delivery', desc: 'Instant data delivery' },
            { icon: Clock, title: 'FREE Beta', desc: '10 minutes weekly' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 text-vocal-white mb-4" />
              <h3 className="text-base sm:text-base sm:text-lg font-montserrat font-600 text-vocal-white mb-2">{feature.title}</h3>
              <p className="text-vocal-white/80 font-montserrat text-xs sm:text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Alpha Preview */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-3xl font-montserrat font-600 text-vocal-white text-center mb-12">
          Alpha Version
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: 'Web3 Analytics', desc: 'Real-time portfolio analysis' },
            { icon: Phone, title: 'Wallet Integration', desc: 'Direct MetaMask commands' },
            { icon: Mic, title: 'Cross-Chain Trading', desc: 'Voice-first transactions' }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 text-vocal-white mb-4" />
              <h3 className="text-lg font-montserrat font-600 text-vocal-white mb-2">{feature.title}</h3>
              <p className="text-vocal-white/80 font-montserrat text-xs sm:text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Urgency Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-center bg-vocal-warning/10 backdrop-blur-sm p-8 rounded-xl border border-vocal-warning/30"
      >
        <h2 className="text-2xl sm:text-3xl font-montserrat font-600 text-vocal-warning mb-6">
          {isWaitlist ? 'Join Waitlist' : 'Limited Beta'}
        </h2>
        <p className="text-base sm:text-lg text-vocal-white/90 font-montserrat mb-8">
          {isWaitlist 
            ? 'Beta full. Join waitlist for Alpha.'
            : `${remainingSpots} spots remaining.`
          }
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8 flex-wrap">
          <div className="flex items-center text-vocal-white/80 font-montserrat">
            <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            giulianoaibot@gmail.com
          </div>
          <div className="flex items-center text-vocal-white/80 font-montserrat">
            <Phone className="w-5 h-5 mr-2" />
            +447437704827
          </div>
        </div>
        <button className="bg-vocal-black text-vocal-white px-8 py-4 rounded-lg font-montserrat font-500 text-lg hover:bg-gray-800 transition-all duration-200 transform hover:scale-105">
          {isWaitlist ? 'Join Waitlist' : 'Reserve Beta'}
        </button>
      </motion.section>
    </div>
  );
};