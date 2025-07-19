import React, { useEffect, useState } from 'react';
import { Play, Mic, Mail, Phone, Clock, Users, Zap, ArrowRight, Sparkles, Target, Rocket, Shield, Bitcoin, DollarSign, Coins, Settings } from 'lucide-react';
import { useHorizontalScroll } from '../hooks/useHorizontalScroll';
import { HorizontalScrollIndicator } from '../components/shared/HorizontalScrollIndicator';
import { GSAPControlPanel } from '../components/admin/GSAPControlPanel';

/**
 * HomePage Component - Single page scroll experience with live text effects
 * Why: Creates immersive voice-first Web3 demo with seamless navigation
 * How: Horizontal scroll with dynamic sidebar and live text animations
 */
export const HomePage: React.FC = () => {
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showControlPanel, setShowControlPanel] = useState(false);
  
  // Keyboard shortcut for control panel (Ctrl+Shift+G)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key === 'G') {
        event.preventDefault();
        setShowControlPanel(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Live text effect for demo section
  const demoTexts = [
    "Hey Vocal, what's my wallet balance?",
    "Show me my recent transactions",
    "Check my portfolio status",
    "Send 10 USDC to Alice",
    "What's my total asset value?"
  ];

  // Initialize GSAP-native horizontal scroll with 4 sections: Demo → Features → Roadmap → About Us
  const { containerRef, registerSection, scrollToSection, getCurrentSection } = useHorizontalScroll({
    sectionCount: 4,
    speed: 1.2,
    snap: true,
    indicators: false,
    ease: "none",
    anticipatePin: 1
  });

  const sectionNames = ['Demo', 'Features', 'Roadmap', 'About Us'];

  // Live typing effect for demo section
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

  /**
   * Handle login action - navigate to dashboard
   * Why: Provides proper navigation to user dashboard
   */
  const handleLogin = () => {
    // Navigate to dashboard page
    window.location.href = '/dashboard';
  };

  /**
   * Handle admin login action - navigate to admin dashboard
   * Why: Provides separate admin access with enhanced controls
   */
  const handleAdminLogin = () => {
    // Navigate to admin dashboard or show admin login modal
    window.location.href = '/admin';
  };

  /**
   * Toggle admin control panel
   * Why: Provides quick access to GSAP animation controls for admins
   */
  const toggleAdminPanel = () => {
    setShowControlPanel(prev => !prev);
  };

  return (
    <div className="overflow-hidden bg-gradient-to-r from-[#2245C1] via-[#1a3a9e] to-[#2245C1] font-montserrat relative">
      {/* SEO Meta Tags */}
      <title>Best Voice-First Web3 App - Vocal AI Crypto Assistant</title>
      <meta name="description" content="Revolutionary horizontal scrolling Web3 experience. Voice-activated crypto data and wallet management." />
      <meta name="keywords" content="next-gen voice crypto app, horizontal scroll Web3, innovative AI wallet" />
      
      {/* Navigation Buttons */}
      <div className="fixed top-6 right-6 z-50 flex gap-3">
        {/* User Login Button */}
        <button
          onClick={handleLogin}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full text-sm font-600 hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Login
        </button>
        
        {/* Admin Login Button */}
        <button
          onClick={handleAdminLogin}
          className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full text-sm font-600 hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Admin
        </button>
        
        {/* Admin Control Panel Toggle */}
        <button
          onClick={toggleAdminPanel}
          className="p-3 bg-black/80 backdrop-blur-sm text-white rounded-full hover:bg-black/90 transition-all duration-300 shadow-lg"
          title="Toggle Animation Controls (Ctrl+Shift+G)"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Enhanced Dynamic Right Sidebar */}
      <div className="fixed right-4 md:right-6 top-1/2 transform -translate-y-1/2 z-50 bg-black/30 backdrop-blur-md rounded-2xl p-3 md:p-4 border border-white/30 shadow-2xl">
        <div className="flex flex-col space-y-3">
          {sectionNames.map((name, index) => (
            <button
              key={index}
              onClick={() => scrollToSection(index)}
              className={`px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-600 transition-all duration-300 transform hover:scale-105 ${
                getCurrentSection() === index
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105'
                  : 'text-white/80 hover:text-white hover:bg-white/20'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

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
      
      {/* Horizontal Scroll Wrapper */}
      <div className="horizontal-scroll-wrapper">
        {/* Horizontal Scroll Container */}
        <div ref={containerRef} className="horizontal-scroll-container">
          
          {/* Section 1: Demo - How This Solution Works */}
          <section 
            ref={(el) => registerSection(el, 0)}
            className="w-screen h-screen flex items-center justify-center px-4 md:px-8 relative"
          >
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
              onClick={() => scrollToSection(1)}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 md:px-12 py-4 md:py-5 rounded-full font-700 text-lg md:text-xl hover:scale-105 transition-all duration-300 flex items-center space-x-3 mx-auto shadow-2xl hover:shadow-purple-500/25"
            >
              <span>Scroll for Features</span>
              <ArrowRight className="w-5 md:w-6 h-5 md:h-6" />
            </button>
          </div>
        </section>

        {/* Section 2: Features */}
        <section 
          ref={(el) => registerSection(el, 1)}
          className="w-screen h-screen flex items-center justify-center px-4 md:px-8"
        >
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

        {/* Section 3: Roadmap */}
        <section 
          ref={(el) => registerSection(el, 2)}
          className="w-screen h-screen flex items-center justify-center px-4 md:px-8"
        >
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

        {/* Section 4: About Us */}
        <section 
          ref={(el) => registerSection(el, 3)}
          className="w-screen h-screen flex items-center justify-center px-4 md:px-8"
        >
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
                onClick={handleLogin}
                className="login-btn inline-block px-12 md:px-16 py-5 md:py-6 rounded-full font-800 text-xl md:text-2xl text-ultra-white hover:scale-105 transition-all duration-300"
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
      </div>
      
      {/* Enhanced Horizontal Scroll Progress Indicator */}
      <HorizontalScrollIndicator />
      
      {/* GSAP Admin Control Panel */}
      <GSAPControlPanel 
        isVisible={showControlPanel}
        onToggleVisibility={() => setShowControlPanel(!showControlPanel)}
      />
    </div>
  );
};