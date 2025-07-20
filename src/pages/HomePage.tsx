import React, { useEffect, useState } from 'react';
import { Play, Mic, Mail, Phone, Clock, Users, Zap, ArrowRight, Sparkles, Target, Rocket, Shield, Bitcoin, DollarSign, Coins, TrendingUp, BarChart3 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Live text effect for demo section
  const demoTexts = [
    "Hey Vocal, what's my wallet balance?",
    "Show me my recent transactions",
    "Check my portfolio status",
    "Send 10 USDC to Alice",
    "What's my total asset value?"
  ];

  useEffect(() => {
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    const typeText = () => {
      const currentFullText = demoTexts[textIndex];
      
      if (!isDeleting) {
        setCurrentText(currentFullText.substring(0, charIndex + 1));
        charIndex++;
        
        if (charIndex === currentFullText.length) {
          setIsTyping(false);
          setTimeout(() => {
            isDeleting = true;
            setIsTyping(true);
          }, 2000);
        }
      } else {
        setCurrentText(currentFullText.substring(0, charIndex - 1));
        charIndex--;
        
        if (charIndex === 0) {
          isDeleting = false;
          textIndex = (textIndex + 1) % demoTexts.length;
          setIsTyping(true);
        }
      }
    };

    const interval = setInterval(typeText, isDeleting ? 50 : 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const sections = gsap.utils.toArray('.section');
    sections.forEach((section, index) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        pin: true,
        pinSpacing: false,
        end: 'bottom top',
      });
    });
  }, []);

  return (
    <div className="min-h-screen snap-y snap-mandatory overflow-y-scroll bg-gradient-to-r from-[#2245C1] via-[#1a3a9e] to-[#2245C1] font-montserrat relative">
      {/* SEO Meta Tags */}
      <title>Best Voice-First Web3 App - Vocal AI Crypto Assistant</title>
      <meta name="description" content="Revolutionary horizontal scrolling Web3 experience. Voice-activated crypto data and wallet management." />
      <meta name="keywords" content="next-gen voice crypto app, horizontal scroll Web3, innovative AI wallet" />
      
      {/* Enhanced Flying Crypto Icons with better animations */}
      <div className="fixed inset-0 pointer-events-none z-10">
        <div className="absolute top-20 left-20 w-6 md:w-8 h-6 md:h-8 text-yellow-400 opacity-40 animate-bounce" style={{animationDelay: '0s'}}>
          <Bitcoin className="w-full h-full drop-shadow-lg" />
        </div>
        <div className="absolute top-40 right-32 w-5 md:w-6 h-5 md:h-6 text-green-400 opacity-50 animate-pulse" style={{animationDelay: '1s'}}>
          <DollarSign className="w-full h-full drop-shadow-lg" />
        </div>
        <div className="absolute bottom-32 left-32 w-6 md:w-7 h-6 md:h-7 text-blue-400 opacity-45 animate-bounce" style={{animationDelay: '2s'}}>
          <Coins className="w-full h-full drop-shadow-lg" />
        </div>
        <div className="absolute top-60 left-1/3 w-4 md:w-5 h-4 md:h-5 text-purple-400 opacity-40 animate-pulse" style={{animationDelay: '3s'}}>
          <Zap className="w-full h-full drop-shadow-lg" />
        </div>
        <div className="absolute bottom-20 right-20 w-5 md:w-6 h-5 md:h-6 text-pink-400 opacity-35 animate-bounce" style={{animationDelay: '4s'}}>
          <Sparkles className="w-full h-full drop-shadow-lg" />
        </div>
      </div>
      
      {/* Sections with vertical scrolling */}
      <section className="section h-screen flex items-center justify-center px-4 md:px-8 relative">
        <div className="max-w-5xl text-center">
          <h1 data-animate className="text-4xl md:text-6xl lg:text-8xl font-800 text-white mb-6 md:mb-8 leading-tight">
            World's First
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text animate-pulse">
              Voice-First Web3 Banking
            </span>
          </h1>
          
          <p data-animate className="text-lg md:text-2xl text-white/90 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed">
            Safer asset management and faster access with non-custodial wallets. No investment advice - focus on secure, instant transactions.
          </p>
          
          <div data-animate className="relative mb-8 md:mb-12">
            <div className="bg-black/40 backdrop-blur-md rounded-3xl p-6 md:p-12 border border-white/30 shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-2xl flex items-center justify-center relative overflow-hidden">
                <div className="flex items-center space-x-4 md:space-x-8 z-20">
                  <div className="w-16 md:w-24 h-16 md:h-24 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center animate-pulse shadow-2xl">
                    <Mic className="text-white w-8 md:w-12 h-8 md:h-12" />
                  </div>
                  <div className="w-20 md:w-28 h-20 md:h-28 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-2xl">
                    <Play className="text-white w-10 md:w-14 h-10 md:h-14" />
                  </div>
                </div>
                
                {/* Enhanced Animated Waves */}
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="w-32 md:w-40 h-32 md:h-40 border-2 border-blue-400/40 rounded-full animate-ping"></div>
                  <div className="absolute w-44 md:w-56 h-44 md:h-56 border-2 border-purple-400/30 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                  <div className="absolute w-56 md:w-72 h-56 md:h-72 border border-pink-400/20 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
                </div>
              
                {/* Live Typing Demo Text - Moved inside demo container */}
                <div className="absolute bottom-4 left-0 right-0 mt-6 md:mt-8 text-white/90 text-base md:text-lg min-h-[3rem] flex flex-col items-center justify-center z-30">
                  <p className="text-white/70 mb-2">Try saying:</p>
                  <p className="text-blue-400 font-600 text-center">
                    "{currentText}"
                    <span className={`inline-block w-0.5 h-5 bg-blue-400 ml-1 ${isTyping ? 'animate-pulse' : ''}`}></span>
                  </p>
                  <p className="mt-3 text-green-400 text-sm md:text-base">✓ Voice command processed instantly</p>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            data-animate
            className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 md:px-12 py-4 md:py-5 rounded-full font-700 text-lg md:text-xl hover:scale-105 transition-all duration-300 flex items-center space-x-3 mx-auto shadow-2xl hover:shadow-purple-500/25"
          >
            <span>Scroll for Features</span>
            <ArrowRight className="w-5 md:w-6 h-5 md:h-6" />
          </button>
        </div>
      </section>

      {/* Solutions Section - Merged from SolutionsPage */}
      <section className="section h-screen flex items-center justify-center px-4 md:px-8">
        <div className="max-w-7xl">
          <h2 data-animate className="text-4xl md:text-5xl lg:text-6xl font-800 text-white text-center mb-16 md:mb-20">
            Voice-Powered Web3 Solutions
            <span className="block text-2xl md:text-3xl lg:text-4xl text-purple-400 font-600 mt-4">
              Transform Blockchain Interaction
            </span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {[
              {
                icon: TrendingUp,
                title: "Voice-First Crypto Trading",
                description: "Execute trades, check balances, and manage portfolios through natural voice commands.",
                features: ["Real-time price alerts", "Voice-activated trading", "Portfolio management", "Risk assessment"],
                color: 'from-green-400 to-teal-400'
              },
              {
                icon: Zap,
                title: "Smart Contract Interaction",
                description: "Deploy and interact with smart contracts using simple voice commands.",
                features: ["Contract deployment", "Function calls", "Event monitoring", "Gas optimization"],
                color: 'from-blue-400 to-purple-400'
              },
              {
                icon: BarChart3,
                title: "DeFi Protocol Integration",
                description: "Access lending, borrowing, and yield farming protocols through voice.",
                features: ["Yield farming", "Liquidity provision", "Lending/borrowing", "Staking rewards"],
                color: 'from-purple-400 to-pink-400'
              }
            ].map((solution, index) => (
              <div
                key={index}
                data-animate
                className="bg-white/10 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/30 hover:bg-white/20 transition-all duration-500 hover:scale-105 group shadow-2xl hover:shadow-blue-500/20"
              >
                <div className={`w-16 md:w-20 h-16 md:h-20 bg-gradient-to-br ${solution.color} rounded-3xl flex items-center justify-center mb-6 md:mb-8 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                  <solution.icon className="w-8 md:w-10 h-8 md:h-10 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-700 text-white mb-3 md:mb-4">{solution.title}</h3>
                <p className="text-white/80 text-sm md:text-base leading-relaxed mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-white/70 text-sm">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Integration Section */}
          <div data-animate className="mt-16 md:mt-20 text-center">
            <h3 className="text-2xl md:text-3xl font-700 text-white mb-8">
              Seamless Integration
            </h3>
            <p className="text-lg text-white/80 mb-12">
              Our voice-first approach integrates with leading Web3 protocols and services
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {['Ethereum', 'Polygon', 'Solana', 'Arbitrum'].map((protocol, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-lg mx-auto mb-3" />
                  <p className="text-white font-600">{protocol}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section h-screen flex items-center justify-center px-4 md:px-8">
        <div className="max-w-7xl">
          <h2 data-animate className="text-4xl md:text-5xl lg:text-6xl font-800 text-white text-center mb-16 md:mb-20">
            Revolutionary Features
            <span className="block text-2xl md:text-3xl lg:text-4xl text-blue-400 font-600 mt-4">
              Voice-Powered Web3 Experience
            </span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
            {[
              { icon: Mic, title: 'Real-Time Voice', desc: 'Natural language crypto commands with instant response', color: 'from-blue-400 to-cyan-400' },
              { icon: Users, title: 'Human-Like AI', desc: 'Premium conversational experience with personality', color: 'from-purple-400 to-pink-400' },
              { icon: Mail, title: 'Smart Delivery', desc: 'Instant portfolio updates via email and voice', color: 'from-green-400 to-blue-400' },
              { icon: Clock, title: 'FREE Beta Access', desc: '10 minutes weekly - no credit card required', color: 'from-orange-400 to-red-400' }
            ].map((feature, index) => (
              <div
                key={index}
                data-animate
                className="bg-white/10 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/30 hover:bg-white/20 transition-all duration-500 hover:scale-105 group shadow-2xl hover:shadow-blue-500/20"
              >
                <div className={`w-16 md:w-20 h-16 md:h-20 bg-gradient-to-br ${feature.color} rounded-3xl flex items-center justify-center mb-6 md:mb-8 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className="w-8 md:w-10 h-8 md:h-10 text-white" />
                </div>
                <h3 className="text-xl md:text-2xl font-700 text-white mb-3 md:mb-4">{feature.title}</h3>
                <p className="text-white/80 text-sm md:text-base leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section h-screen flex items-center justify-center px-4 md:px-8">
        <div className="max-w-6xl">
          <h2 data-animate className="text-4xl md:text-5xl lg:text-6xl font-800 text-white text-center mb-16 md:mb-20">
            Development Roadmap
            <span className="block text-2xl md:text-3xl text-green-400 font-600 mt-4">
              Building The Future of Web3
            </span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6 md:gap-10">
            {[
              { 
                icon: Target, 
                phase: 'Phase 1 - Alpha', 
                title: 'Voice Foundation', 
                desc: 'Core voice commands for layer 1 info, basic wallet authentication, emphasis on safety',
                status: 'Current',
                color: 'from-green-400 to-teal-400' 
              },
              { 
                icon: Rocket, 
                phase: 'Phase 2 - Beta', 
                title: 'Advanced Security', 
                desc: 'Multi-chain wallet support, stablecoin integration, faster transaction access',
                status: 'Q2 2024',
                color: 'from-blue-400 to-purple-400' 
              },
              { 
                icon: Shield, 
                phase: 'Phase 3 - Production', 
                title: 'Full Innovation', 
                desc: 'Web3 debit card support, USD-backed stablecoins, non-custodial banking features',
                status: 'Q3 2024',
                color: 'from-purple-400 to-pink-400' 
              }
            ].map((phase, index) => (
              <div
                key={index}
                data-animate
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/30 hover:border-white/50 transition-all duration-500 hover:scale-105 group relative shadow-2xl hover:shadow-purple-500/20"
              >
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs md:text-sm font-700 ${
                    phase.status === 'Current' ? 'bg-green-500/30 text-green-400 border border-green-400/50' : 'bg-blue-500/30 text-blue-400 border border-blue-400/50'
                  }`}>
                    {phase.status}
                  </span>
                </div>
                
                <div className={`w-20 md:w-24 h-20 md:h-24 bg-gradient-to-br ${phase.color} rounded-3xl flex items-center justify-center mb-6 md:mb-8 group-hover:rotate-6 transition-transform duration-300 shadow-lg`}>
                  <phase.icon className="w-10 md:w-12 h-10 md:h-12 text-white" />
                </div>
                
                <div className="mb-4">
                  <span className="text-white/60 text-xs md:text-sm font-600 uppercase tracking-wider">{phase.phase}</span>
                  <h3 className="text-xl md:text-2xl font-800 text-white mt-1">{phase.title}</h3>
                </div>
                
                <p className="text-white/80 text-sm md:text-base leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section h-screen flex items-center justify-center px-4 md:px-8">
        <div className="max-w-5xl text-center">
          <h2 data-animate className="text-4xl md:text-5xl lg:text-6xl font-800 text-white mb-6 md:mb-8">
            About Vocal Web3
            <span className="block text-2xl md:text-3xl text-purple-400 font-600 mt-4">
              Pioneering Voice-First Crypto
            </span>
          </h2>
          
          <p data-animate className="text-lg md:text-2xl text-white/90 mb-8 md:mb-12 max-w-4xl mx-auto leading-relaxed">
            We're building the future where crypto interaction is as natural as conversation. 
            No more complex interfaces - just speak and your crypto responds.
          </p>
          
          <div data-animate className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16">
            <div className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-white/30 shadow-2xl hover:shadow-blue-500/20 transition-all duration-300">
              <h3 className="text-xl md:text-2xl font-700 text-white mb-4">Our Mission</h3>
              <p className="text-white/80 text-sm md:text-base leading-relaxed">
                Democratize Web3 access through intuitive voice interfaces, making crypto 
                management accessible to everyone, regardless of technical expertise.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-3xl border border-white/30 shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
              <h3 className="text-xl md:text-2xl font-700 text-white mb-4">Our Vision</h3>
              <p className="text-white/80 text-sm md:text-base leading-relaxed">
                A world where blockchain technology seamlessly integrates into daily life 
                through natural voice interactions and AI-powered assistance.
              </p>
            </div>
          </div>
          
          <div data-animate className="space-y-6 md:space-y-8">
            <button
              className="inline-block px-12 md:px-16 py-5 md:py-6 rounded-full font-800 text-xl md:text-2xl text-white hover:scale-105 transition-all duration-300 bg-gradient-to-r from-purple-500 to-blue-500"
            >
              Start Your Journey
            </button>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 text-white/70">
              <div className="flex items-center">
                <Mail className="w-5 md:w-6 h-5 md:h-6 mr-3" />
                <span className="text-base md:text-lg">giulianoaibot@gmail.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 md:w-6 h-5 md:h-6 mr-3" />
                <span className="text-base md:text-lg">+447437704827</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
