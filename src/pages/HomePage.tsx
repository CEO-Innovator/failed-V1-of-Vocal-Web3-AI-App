import React, { useEffect, useState } from 'react';
import { Play, Mic, Mail, Phone, Clock, Users, Zap, ArrowRight, Target, Rocket, Shield, TrendingUp, BarChart3 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState('');

  // Live text effect for demo section
  const demoTexts = [
    "Hey Vocal, what's my Total MetaMask wallet balance?",
    "What were my Last 2 transactions?",
    "Can you check if I send the 3.5 Eth to Bob?",
    "Send 10 USDC to Alice",
    "What's my total assets value across My Connected Wallets?"
  ];

  // Handle editing functions
  const handleTextClick = () => {
    setIsEditing(true);
    setEditText(currentText);
  };

  const handleTextSave = () => {
    if (editText.trim()) {
      setCurrentText(editText);
      setIsEditing(false);
    }
  };

  const handleTextCancel = () => {
    setIsEditing(false);
    setEditText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTextSave();
    } else if (e.key === 'Escape') {
      handleTextCancel();
    }
  };

  useEffect(() => {
    // Skip animation if editing
    if (isEditing) return;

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
  }, [isEditing]);

  useEffect(() => {
    // Simple scroll animations without pinning to avoid overlay issues
    const sections = gsap.utils.toArray('.section');
    sections.forEach((section) => {
      gsap.fromTo(section as Element,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section as Element,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }, []);

  return (
    <div className="min-h-screen overflow-y-auto bg-[#181C2F] font-montserrat relative">
      {/* SEO Meta Tags */}
      <title>The only Voice-First Cross-Wallet Assets Manager in the Wolrd</title>
      <meta name="description" content="Revolutionary horizontal scrolling Web3 experience. Voice-activated crypto data and wallet management." />
      <meta name="keywords" content="next-gen voice crypto app, horizontal scroll Web3, innovative AI wallet" />
      
      {/* Sections with vertical scrolling */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="max-w-5xl w-full text-center">
          <h1 data-animate className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white mb-6 md:mb-8 leading-tight">
            World's First
            <span className="block bg-gradient-to-r from-green-400 via-green-400 to-green-400 text-transparent bg-clip-text animate-pulse">
              Voice-First Web3 Banking
            </span>
          </h1>
          
          <p data-animate className="text-base md:text-lg lg:text-xl xl:text-2xl text-white mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed px-4">
            Safer asset management and faster access with non-custodial wallets. No investment advice - focus on secure, instant transactions.
          </p>
          
          <div data-animate className="relative mb-8 md:mb-12 z-10">
            <div className="bg-black backdrop-blur-md rounded-3xl p-4 md:p-6 shadow-2xl">
              <div className="aspect-video bg-black rounded-2xl flex flex-col items-center justify-center relative overflow-hidden">
                {/* Try saying header - positioned at top */}
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-center z-30">
                  <h3 className="text-white text-base md:text-lg font-semibold mb-2">Try saying:</h3>
                  {isEditing ? (
                    <div className="flex flex-col items-center space-y-2">
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={handleKeyPress}
                        className="bg-black/80 text-green-400 font-semibold px-3 py-1 rounded border border-green-400/50 focus:outline-none focus:border-green-400 text-center min-w-[300px]"
                        autoFocus
                        placeholder="Enter your custom text..."
                      />
                      <div className="flex space-x-2">
                        <button
                          onClick={handleTextSave}
                          className="bg-green-400 text-black px-3 py-1 rounded text-xs font-semibold hover:bg-green-300 transition-colors"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleTextCancel}
                          className="bg-gray-600 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-gray-500 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p 
                      className="text-green-400 font-semibold whitespace-nowrap cursor-pointer hover:text-green-300 transition-colors"
                      onClick={handleTextClick}
                      title="Click to edit"
                    >
                      "{currentText}"
                      <span className={`inline-block w-0.5 h-5 bg-green-400 ml-1 ${isTyping ? 'animate-pulse' : ''}`}></span>
                    </p>
                  )}
                </div>

                {/* Main demo controls - centered play button only */}
                <div className="flex items-center justify-center z-20">
                  <div className="w-20 md:w-28 h-20 md:h-28 bg-gradient-to-br from-green-400 to-green-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-2xl">
                    <div className="w-16 md:w-22 h-16 md:h-22 bg-black rounded-full flex items-center justify-center">
                      <Play className="text-white w-10 md:w-14 h-10 md:h-14" />
                    </div>
                  </div>
                </div>
                
                {/* Enhanced Animated Waves */}
                <div className="absolute inset-0 flex items-center justify-center z-5">
                  <div className="w-32 md:w-40 h-32 md:h-40 border-2 border-green-400/40 rounded-full animate-ping"></div>
                  <div className="absolute w-44 md:w-56 h-44 md:h-56 border-2 border-green-400/30 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                  <div className="absolute w-56 md:w-72 h-56 md:h-72 border border-green-400/20 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            data-animate
            className="bg-gradient-to-r from-green-500 to-green-500 text-white px-6 md:px-8 lg:px-12 py-3 md:py-4 lg:py-5 rounded-full font-bold text-base md:text-lg lg:text-xl hover:scale-105 transition-all duration-300 flex items-center space-x-3 mx-auto shadow-2xl hover:shadow-green-500/25"
          >
            <span>Scroll for Features</span>
            <div className="w-6 md:w-7 lg:w-8 h-6 md:h-7 lg:h-8 bg-black rounded-full flex items-center justify-center">
              <ArrowRight className="w-4 md:w-5 lg:w-6 h-4 md:h-5 lg:h-6" />
            </div>
          </button>
        </div>
      </section>

      {/* Solutions Section - Merged from SolutionsPage */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="max-w-7xl w-full">
          <h2 data-animate className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white text-center mb-16 md:mb-20">
            Voice-Powered Web3 Solutions
            <span className="block text-2xl md:text-3xl lg:text-4xl text-green-400 font-semibold mt-4">
              Transform Blockchain Interaction
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10 xl:gap-12">
            {[
              {
                icon: TrendingUp,
                title: "Voice-First Crypto Trading",
                description: "Execute trades, check balances, and manage portfolios through natural voice commands.",
                features: ["Real-time price alerts", "Voice-activated trading", "Portfolio management", "Risk assessment"],
                color: 'from-green-400 to-green-400'
              },
              {
                icon: Zap,
                title: "Smart Contract Interaction",
                description: "Deploy and interact with smart contracts using simple voice commands.",
                features: ["Contract deployment", "Function calls", "Event monitoring", "Gas optimization"],
                color: 'from-green-400 to-green-400'
              },
              {
                icon: BarChart3,
                title: "DeFi Protocol Integration",
                description: "Access lending, borrowing, and yield farming protocols through voice.",
                features: ["Yield farming", "Liquidity provision", "Lending/borrowing", "Staking rewards"],
                color: 'from-green-400 to-green-400'
              }
            ].map((solution, index) => (
              <div
                key={index}
                data-animate
                className="bg-white/10 backdrop-blur-md p-6 md:p-8 lg:p-10 rounded-2xl md:rounded-3xl border border-white/30 hover:bg-white/20 transition-all duration-500 hover:scale-105 group shadow-2xl hover:shadow-green-500/20"
              >
                <div className={`w-14 md:w-16 lg:w-20 h-14 md:h-16 lg:h-20 bg-gradient-to-br ${solution.color} rounded-2xl md:rounded-3xl flex items-center justify-center mb-4 md:mb-6 lg:mb-8 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                  <div className="w-10 md:w-12 lg:w-14 h-10 md:h-12 lg:h-14 bg-black rounded-xl md:rounded-2xl flex items-center justify-center">
                    <solution.icon className="w-7 md:w-8 lg:w-10 h-7 md:h-8 lg:h-10 text-white" />
                  </div>
                </div>
                <h3 className="text-lg md:text-xl lg:text-2xl font-extrabold text-white mb-3 md:mb-4">{solution.title}</h3>
                <p className="text-white text-sm md:text-base leading-relaxed mb-4 font-semibold">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-white text-xs md:text-sm font-semibold">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Integration Section */}
          <div data-animate className="mt-16 md:mt-20 text-center">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-8">
              Seamless Integration
            </h3>
            <p className="text-lg text-white mb-12 font-semibold">
              Our voice-first approach integrates with leading Web3 protocols and services
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
              {['Ethereum', 'Polygon', 'Solana', 'Arbitrum'].map((protocol, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-10 md:w-12 h-10 md:h-12 bg-gradient-to-r from-green-400 to-green-400 rounded-lg mx-auto mb-3" />
                  <p className="text-white font-semibold text-sm md:text-base">{protocol}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="max-w-7xl w-full">
          <h2 data-animate className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white text-center mb-16 md:mb-20">
            Revolutionary Features
            <span className="block text-2xl md:text-3xl lg:text-4xl text-green-400 font-semibold mt-4">
              Voice-Powered Web3 Experience
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10 xl:gap-12">
            {[
              { icon: Mic, title: 'Real-Time Voice', desc: 'Natural language crypto commands with instant response', color: 'from-green-400 to-green-400' },


              { icon: Users, title: 'Human-Like AI', desc: 'Premium conversational experience with personality', color: 'from-green-400 to-green-400' },
              { icon: Mail, title: 'Smart Delivery', desc: 'Instant portfolio updates via email and voice', color: 'from-green-400 to-green-400' },
              { icon: Clock, title: 'FREE Beta Access', desc: '10 minutes weekly - no credit card required', color: 'from-green-400 to-green-400' }
            ].map((feature, index) => (
              <div
                key={index}
                data-animate
                className="bg-white/10 backdrop-blur-md p-6 md:p-8 lg:p-10 rounded-2xl md:rounded-3xl border border-white/30 hover:bg-white/20 transition-all duration-500 hover:scale-105 group shadow-2xl hover:shadow-green-500/20"
              >
                <div className={`w-14 md:w-16 lg:w-20 h-14 md:h-16 lg:h-20 bg-gradient-to-br ${feature.color} rounded-2xl md:rounded-3xl flex items-center justify-center mb-4 md:mb-6 lg:mb-8 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                  <div className="w-10 md:w-12 lg:w-14 h-10 md:h-12 lg:h-14 bg-black rounded-xl md:rounded-2xl flex items-center justify-center">
                    <feature.icon className="w-7 md:w-8 lg:w-10 h-7 md:h-8 lg:h-10 text-white" />
                  </div>
                </div>
                <h3 className="text-lg md:text-xl lg:text-2xl font-extrabold text-white mb-3 md:mb-4">{feature.title}</h3>
                <p className="text-white text-sm md:text-base leading-relaxed font-semibold">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="max-w-6xl w-full">
          <h2 data-animate className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white text-center mb-16 md:mb-20">
            Development Roadmap
            <span className="block text-2xl md:text-3xl text-green-400 font-semibold mt-4">
              Building The Future of Web3
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-10 xl:gap-12">
            {[
              { 
                icon: Target, 
                phase: 'Phase 1 - Alpha', 
                title: 'Voice Foundation', 
                desc: 'Core voice commands for layer 1 info, basic wallet authentication, emphasis on safety',
                status: 'Current',
                color: 'from-green-400 to-green-400' 
              },
              { 
                icon: Rocket, 
                phase: 'Phase 2 - Beta', 
                title: 'Advanced Security', 
                desc: 'Multi-chain wallet support, stablecoin integration, faster transaction access',
                status: 'Q2 2024',
                color: 'from-green-400 to-green-400' 
              },
              { 
                icon: Shield, 
                phase: 'Phase 3 - Production', 
                title: 'Full Innovation', 
                desc: 'Web3 debit card support, USD-backed stablecoins, non-custodial banking features',
                status: 'Q3 2024',
                color: 'from-green-400 to-green-400' 
              }
            ].map((phase, index) => (
              <div
                key={index}
                data-animate
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md p-6 md:p-8 lg:p-10 rounded-2xl md:rounded-3xl border border-white/30 hover:border-white/50 transition-all duration-500 hover:scale-105 group relative shadow-2xl hover:shadow-green-500/20"
              >
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs md:text-sm font-bold ${
                    phase.status === 'Current' ? 'bg-green-500/30 text-green-400 border border-green-400/50' : 'bg-green-500/30 text-green-400 border border-green-400/50'
                  }`}>
                    {phase.status}
                  </span>
                </div>
                
                <div className={`w-16 md:w-20 lg:w-24 h-16 md:h-20 lg:h-24 bg-gradient-to-br ${phase.color} rounded-2xl md:rounded-3xl flex items-center justify-center mb-4 md:mb-6 lg:mb-8 group-hover:rotate-6 transition-transform duration-300 shadow-lg`}>
                  <div className="w-12 md:w-14 lg:w-16 h-12 md:h-14 lg:h-16 bg-black rounded-xl md:rounded-2xl flex items-center justify-center">
                    <phase.icon className="w-8 md:w-10 lg:w-12 h-8 md:h-10 lg:h-12 text-white" />
                  </div>
                </div>
                
                <div className="mb-4">
                  <span className="text-white text-xs md:text-sm font-semibold uppercase tracking-wider">{phase.phase}</span>
                  <h3 className="text-lg md:text-xl lg:text-2xl font-extrabold text-white mt-1">{phase.title}</h3>
                </div>
                
                <p className="text-white text-sm md:text-base leading-relaxed font-semibold">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="max-w-5xl w-full text-center">
          <h2 data-animate className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 md:mb-8">
            About Vocal Web3
            <span className="block text-2xl md:text-3xl text-green-400 font-semibold mt-4">
              Pioneering Voice-First Crypto
            </span>
          </h2>
          
          <p data-animate className="text-lg md:text-2xl text-white mb-8 md:mb-12 max-w-4xl mx-auto leading-relaxed font-semibold">
            We're building the future where crypto interaction is as natural as conversation. 
            No more complex interfaces - just speak and your crypto responds.
          </p>
          
          <div data-animate className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 mb-12 md:mb-16">
            <div className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/30 shadow-2xl hover:shadow-blue-500/20 transition-all duration-300">
              <h3 className="text-lg md:text-xl lg:text-2xl font-extrabold text-white mb-4">Our Mission</h3>
              <p className="text-white text-sm md:text-base leading-relaxed font-semibold">
                Democratize Web3 access through intuitive voice interfaces, making crypto 
                management accessible to everyone, regardless of technical expertise.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/30 shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
              <h3 className="text-lg md:text-xl lg:text-2xl font-extrabold text-white mb-4">Our Vision</h3>
              <p className="text-white text-sm md:text-base leading-relaxed font-semibold">
                A world where blockchain technology seamlessly integrates into daily life 
                through natural voice interactions and AI-powered assistance.
              </p>
            </div>
          </div>
          
          <div data-animate className="space-y-6 md:space-y-8">
            <button
              className="w-full sm:w-auto inline-block px-8 md:px-12 lg:px-16 py-4 md:py-5 lg:py-6 rounded-full font-extrabold text-lg md:text-xl lg:text-2xl text-white hover:scale-105 transition-all duration-300 bg-gradient-to-r from-green-500 to-green-500"
            >
              Start Your Journey
            </button>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 lg:gap-8 text-white">
              <div className="flex items-center">
                <div className="w-8 md:w-10 lg:w-12 h-8 md:h-10 lg:h-12 bg-black rounded-lg flex items-center justify-center mr-3">
                  <Mail className="w-4 md:w-5 lg:w-6 h-4 md:h-5 lg:h-6" />
                </div>
                <span className="text-sm md:text-base lg:text-lg font-semibold">giulianoaibot@gmail.com</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 md:w-10 lg:w-12 h-8 md:h-10 lg:h-12 bg-black rounded-lg flex items-center justify-center mr-3">
                  <Phone className="w-4 md:w-5 lg:w-6 h-4 md:h-5 lg:h-6" />
                </div>
                <span className="text-sm md:text-base lg:text-lg font-semibold">+447437704827</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
