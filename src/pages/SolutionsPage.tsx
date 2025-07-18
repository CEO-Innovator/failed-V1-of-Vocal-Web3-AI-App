import React from 'react';
import { Mic, Phone, Mail, Clock, Users, Zap, TrendingUp, BarChart3 } from 'lucide-react';

export const SolutionsPage: React.FC = () => {
  const solutions = [
    {
      title: "Voice-First Crypto Trading",
      description: "Execute trades, check balances, and manage portfolios through natural voice commands.",
      icon: TrendingUp,
      features: ["Real-time price alerts", "Voice-activated trading", "Portfolio management", "Risk assessment"]
    },
    {
      title: "Smart Contract Interaction",
      description: "Deploy and interact with smart contracts using simple voice commands.",
      icon: Zap,
      features: ["Contract deployment", "Function calls", "Event monitoring", "Gas optimization"]
    },
    {
      title: "DeFi Protocol Integration",
      description: "Access lending, borrowing, and yield farming protocols through voice.",
      icon: BarChart3,
      features: ["Yield farming", "Liquidity provision", "Lending/borrowing", "Staking rewards"]
    }
  ];

  return (
    <div className="min-h-screen bg-primary-gradient font-montserrat">
      {/* Hero Section */}
      <div
        className="relative px-4 py-16 sm:py-24"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-montserrat font-700 text-white mb-6">
            Voice-Powered Web3 Solutions
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Transform how you interact with blockchain technology through natural voice commands
          </p>
        </div>
      </div>

      {/* Solutions Grid */}
      <section
        className="px-4 py-16"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-montserrat font-600 text-white text-center mb-12">
            Our Solutions
          </h2>
          
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
              >
                <solution.icon className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-montserrat font-600 text-white mb-3">
                  {solution.title}
                </h3>
                <p className="text-white/80 mb-4">
                  {solution.description}
                </p>
                <ul className="space-y-2">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-white/70">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section
        className="px-4 py-16"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-montserrat font-600 text-white mb-8">
            Seamless Integration
          </h2>
          <p className="text-lg text-white/80 mb-12">
            Our voice-first approach integrates with leading Web3 protocols and services
          </p>
          
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {['Ethereum', 'Polygon', 'Solana', 'Arbitrum'].map((protocol, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg mx-auto mb-3" />
                <p className="text-white font-montserrat font-500">{protocol}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <div
        className="px-4 py-16"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-montserrat font-600 text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Join the future of voice-powered Web3 interactions
          </p>
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-montserrat font-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300">
            Start Building
          </button>
        </div>
      </div>
    </div>
  );
};