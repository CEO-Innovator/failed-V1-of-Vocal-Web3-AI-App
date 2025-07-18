import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Mic, Mail, Phone, Clock, Users, Zap, ArrowRight, Sparkles } from 'lucide-react';
import { useHorizontalScroll, HorizontalScrollIndicator } from '../hooks/useHorizontalScroll';

export const HomePage: React.FC = () => {
  const isWaitlist = false;
  const remainingSpots = 10;

  // Initialize GSAP-native horizontal scroll with 5 sections
  const { containerRef, registerSection, scrollToSection } = useHorizontalScroll({
    sectionCount: 5,
    speed: 1.2,
    snap: true,
    indicators: false,
    ease: "none",
    anticipatePin: 1
  });

  return (
    <div className="overflow-hidden bg-gradient-to-r from-[#2245C1] via-[#1a3a9e] to-[#2245C1] font-montserrat">
      {/* SEO Meta Tags */}
      <title>Best Voice-First Web3 App - Vocal AI Crypto Assistant</title>
      <meta name="description" content="Revolutionary horizontal scrolling Web3 experience. Voice-activated crypto data and wallet management." />
      <meta name="keywords" content="next-gen voice crypto app, horizontal scroll Web3, innovative AI wallet" />
      
      {/* Horizontal Scroll Container */}
      <div ref={containerRef} className="flex h-screen">
        
        {/* Section 1: Hero */}
        <section 
          ref={(el) => registerSection(el, 0)}
          className="min-w-screen h-screen flex items-center justify-center px-8 relative"
        >
          <div className="max-w-4xl text-center">
            <div data-animate className="mb-6">
              <span className="inline-block bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text text-sm font-600 tracking-wider uppercase">
                Revolutionary Experience
              </span>
            </div>
            
            <h1 data-animate className="text-4xl md:text-6xl lg:text-7xl font-700 text-white mb-6 leading-tight">
              Voice-First
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
                Web3 Future
              </span>
            </h1>
            
            <p data-animate className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Experience the next generation of crypto interaction through revolutionary horizontal storytelling
            </p>
            
            <div data-animate className="flex items-center justify-center space-x-4">
              <button 
                onClick={() => scrollToSection(1)}
                className="bg-white text-[#2245C1] px-8 py-4 rounded-full font-600 hover:scale-105 transition-transform duration-300 flex items-center space-x-2"
              >
                <span>Explore Sideways</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div data-animate className="absolute top-20 left-20 w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full opacity-20 animate-pulse"></div>
          <div data-animate className="absolute bottom-32 right-32 w-12 h-12 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full opacity-30 animate-bounce"></div>
        </section>

        {/* Section 2: Features */}
        <section 
          ref={(el) => registerSection(el, 1)}
          className="min-w-screen h-screen flex items-center justify-center px-8"
        >
          <div className="max-w-6xl">
            <h2 data-animate className="text-4xl md:text-5xl font-700 text-white text-center mb-16">
              Voice Commands
              <span className="block text-2xl md:text-3xl text-blue-400 font-500 mt-2">
                Silky-Smooth Interactions
              </span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Mic, title: 'Real-Time Voice', desc: 'Voice-activated crypto data', color: 'from-blue-400 to-cyan-400' },
                { icon: Users, title: 'Human-Like AI', desc: 'Premium voice experience', color: 'from-purple-400 to-pink-400' },
                { icon: Mail, title: 'Email Delivery', desc: 'Instant data delivery', color: 'from-green-400 to-blue-400' },
                { icon: Clock, title: 'FREE Beta', desc: '10 minutes weekly', color: 'from-orange-400 to-red-400' }
              ].map((feature, index) => (
                <div
                  key={index}
                  data-animate
                  className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105 group"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-600 text-white mb-3">{feature.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Demo */}
        <section 
          ref={(el) => registerSection(el, 2)}
          className="min-w-screen h-screen flex items-center justify-center px-8"
        >
          <div className="max-w-5xl text-center">
            <h2 data-animate className="text-4xl md:text-5xl font-700 text-white mb-8">
              Interactive Demo
              <span className="block text-2xl text-purple-400 font-500 mt-2">
                See The Magic In Action
              </span>
            </h2>
            
            <div data-animate className="relative mb-12">
              <div className="bg-black/30 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center animate-pulse">
                      <Mic className="text-white w-10 h-10" />
                    </div>
                    <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                      <Play className="text-white w-12 h-12" />
                    </div>
                  </div>
                  
                  {/* Animated Waves */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 border-2 border-blue-400/30 rounded-full animate-ping"></div>
                    <div className="absolute w-48 h-48 border-2 border-purple-400/20 rounded-full animate-ping animation-delay-1000"></div>
                  </div>
                </div>
              </div>
            </div>
            
            <button 
              data-animate
              onClick={() => scrollToSection(3)}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-10 py-4 rounded-full font-600 hover:scale-105 transition-transform duration-300 flex items-center space-x-3 mx-auto"
            >
              <Sparkles className="w-5 h-5" />
              <span>Continue Journey</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* Section 4: Alpha Preview */}
        <section 
          ref={(el) => registerSection(el, 3)}
          className="min-w-screen h-screen flex items-center justify-center px-8"
        >
          <div className="max-w-6xl">
            <h2 data-animate className="text-4xl md:text-5xl font-700 text-white text-center mb-16">
              Alpha Version
              <span className="block text-2xl text-green-400 font-500 mt-2">
                Next-Gen Web3 Tools
              </span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: 'Web3 Analytics', desc: 'Real-time portfolio analysis with voice commands', color: 'from-yellow-400 to-orange-400' },
                { icon: Phone, title: 'Wallet Integration', desc: 'Direct MetaMask voice control system', color: 'from-green-400 to-teal-400' },
                { icon: Mic, title: 'Cross-Chain Trading', desc: 'Voice-first multi-chain transactions', color: 'from-purple-400 to-indigo-400' }
              ].map((feature, index) => (
                <div
                  key={index}
                  data-animate
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105 group"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform duration-300`}>
                    <feature.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-600 text-white mb-4">{feature.title}</h3>
                  <p className="text-white/70 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: CTA */}
        <section 
          ref={(el) => registerSection(el, 4)}
          className="min-w-screen h-screen flex items-center justify-center px-8"
        >
          <div className="max-w-4xl text-center">
            <div data-animate className="mb-8">
              <span className={`px-6 py-3 rounded-full text-lg font-600 ${
                isWaitlist ? 'bg-white/20 text-white' : 'bg-gradient-to-r from-yellow-400 to-orange-400 text-black'
              }`}>
                {isWaitlist ? 'Waitlist Only' : `${remainingSpots} Beta Spots Remaining`}
              </span>
            </div>
            
            <h2 data-animate className="text-4xl md:text-6xl font-700 text-white mb-6">
              Ready For The
              <span className="block bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 text-transparent bg-clip-text">
                Future?
              </span>
            </h2>
            
            <p data-animate className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
              {isWaitlist 
                ? 'Beta is full. Join the waitlist for Alpha access.'
                : `Only ${remainingSpots} spots left for revolutionary voice-first Web3 experience.`
              }
            </p>
            
            <div data-animate className="space-y-6">
              <Link
                to="/dashboard"
                className="inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-12 py-5 rounded-full font-700 text-xl hover:scale-105 transition-transform duration-300 shadow-2xl"
              >
                {isWaitlist ? 'Join Waitlist' : 'Access FREE Beta'}
              </Link>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-white/60">
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-2" />
                  giulianoaibot@gmail.com
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-2" />
                  +447437704827
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      
      {/* Horizontal Scroll Progress Indicator */}
      <HorizontalScrollIndicator />
    </div>
  );
};