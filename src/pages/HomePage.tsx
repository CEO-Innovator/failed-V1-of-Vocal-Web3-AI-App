import React, { useEffect, useState, useRef } from 'react';
import { Play, Mic, Mail, Target, Rocket, User, Lock } from 'lucide-react';
import { gsap } from 'gsap';
import { WaitlistOverlay } from '../components/WaitlistOverlay';

export const HomePage: React.FC = () => {
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const demoTextRef = useRef<HTMLDivElement>(null);
  
  // Demo text options to cycle through
  const demoTexts = [
    "What's Bitcoin price?",
    "Show my portfolio balance",
    "Send 0.1 ETH to Alice",
    "What's trending in DeFi?",
    "Check my transaction history"
  ];
  
  useEffect(() => {
    if (demoTextRef.current) {
      let currentTextIndex = 0;
      let animationRunning = false;
      let currentTimeline: gsap.core.Timeline | null = null;
      
      const typeText = (text: string, onComplete?: () => void) => {
        const element = demoTextRef.current;
        if (!element || animationRunning) return;
        
        element.textContent = '';
        animationRunning = true;
        
        // Create a timeline for typing animation
        const tl = gsap.timeline({
          onComplete: () => {
            animationRunning = false;
            onComplete?.();
          }
        });
        
        currentTimeline = tl;
        
        // Split text into characters
        const chars = text.split('');
        
        chars.forEach((char, index) => {
           tl.to({}, {
             duration: 0.12, // Slower, more readable typing speed
             ease: "none",
             onComplete: () => {
               if (element && tl.progress() < 1) {
                 element.textContent += char;
               }
             }
           });
         });
        
        return tl;
      };
      
      const startTypingCycle = () => {
        if (animationRunning) return;
        
        const currentText = demoTexts[currentTextIndex];
        
        // Type the current text
        const typingTimeline = typeText(currentText, () => {
          if (animationRunning) return;
          
          // After typing is complete, wait longer before clearing
          gsap.delayedCall(3.5, () => {
            if (animationRunning) return;
            
            // Slower clearing for better readability
            const clearTimeline = gsap.timeline();
            const currentLength = currentText.length;
            animationRunning = true;
            
            for (let i = currentLength; i >= 0; i--) {
              clearTimeline.to({}, {
                duration: 0.06, // Slower clearing
                ease: "none",
                onComplete: () => {
                  if (demoTextRef.current && !clearTimeline.killed()) {
                    demoTextRef.current.textContent = currentText.substring(0, i);
                  }
                }
              });
            }
            
            clearTimeline.call(() => {
              animationRunning = false;
              // Move to next text
              currentTextIndex = (currentTextIndex + 1) % demoTexts.length;
              // Longer pause before starting next cycle
              gsap.delayedCall(1, startTypingCycle);
            });
          });
        });
      };
      
      // Start the typing cycle
      startTypingCycle();
      
      // Cleanup function
      return () => {
        animationRunning = false;
        if (currentTimeline) {
          currentTimeline.kill();
          currentTimeline = null;
        }
        gsap.killTweensOf({});
      };
    }
  }, []);

  return (
    <div className="min-h-screen overflow-y-auto bg-[#181C2F] font-montserrat relative">
      {/* SEO Meta Tags */}
      <title>Vocal Web3 AI by Giuliano Agentic - Voice-First Web3 Banking</title>
      <meta name="description" content="Revolutionary Voice-First Web3 experience. Connect your wallet for real-time insights, voice chat with your MetaMask wallet AI, and get web3 research powered by Coingecko." />
      <meta name="keywords" content="vocal web3, voice-first crypto, web3 banking, metamask wallet AI, voice AI, crypto assets management, web3 research, Giuliano Agentic" />
      
      {/* Hero Section */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="max-w-5xl w-full text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white mb-6 md:mb-8 leading-tight">
            Welcome to Vocal Web3 AI by Giuliano Agentic
          </h1>
          <h2 className="block bg-gradient-to-r from-green-400 via-green-400 to-green-400 text-transparent bg-clip-text animate-pulse text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Voice-First Web3 Banking
          </h2>
          <p className="text-base md:text-lg lg:text-xl xl:text-2xl text-white mb-8 md:mb-12 max-w-3xl leading-relaxed mx-auto">
            Daily Transacting on Web3 = Safety + Vocal Web3 AI = Interface less X Speed
          </p>
          <div data-animate className="relative mb-8 md:mb-12 z-10">
            <div className="bg-black backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-2xl">
              <div className="aspect-video bg-black rounded-2xl flex flex-col items-center justify-center relative overflow-hidden">
                {/* Try saying header - positioned at top with more space */}
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 text-center z-30">
                  <h3 className="text-white text-base md:text-lg font-semibold mb-1">
                    Try saying:
                  </h3>
                  <div 
                    ref={demoTextRef}
                    className="demo-text text-green-400 font-semibold text-center whitespace-nowrap min-w-max mx-auto"
                  >
                    What's Bitcoin price?
                  </div>
                </div>
                {/* Main demo controls - centered play button only with more space from text */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div 
                    onClick={() => setIsWaitlistOpen(true)}
                    className="w-20 md:w-28 h-20 md:h-28 bg-gradient-to-br from-green-400 to-green-400 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-2xl"
                  >
                    <div className="w-16 md:w-22 h-16 md:h-22 bg-black rounded-full flex items-center justify-center">
                      <Play className="text-white w-10 md:w-14 h-10 md:h-14" style={{padding: '5px'}} />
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
            className="bg-gradient-to-r from-green-500 to-green-500 text-white rounded-full font-bold text-base md:text-lg lg:text-xl hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-green-500/25 px-5 py-3"
            onClick={() => {
              const nextSection = document.querySelector('section:nth-child(2)');
              nextSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Features
          </button>
        </div>
      </section>

      {/* Beta Launch Section */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10 bg-[#1a1f33]">
        <div className="max-w-7xl w-full">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
            <div className="w-full md:w-1/2">
              <div className="bg-[#232946] rounded-2xl shadow-xl p-5 w-fit mx-auto">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-green-400 rounded-xl flex items-center justify-center">
                  <Rocket className="text-black w-8 h-8 p-1" />
                </div>
              </div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 text-center">
                PHASE 2 - BETA LAUNCH
              </h2>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-6 text-center">
                We're releasing Beta V1 on 25th July 2025
              </h3>
              <ul className="space-y-4 text-white text-left max-w-lg">
                <li className="flex items-start">
                  <span className="mr-2 font-bold">1.</span>
                  <span>Connect your existing Web3 Wallet to get real time insights on your Portfolio & Transactions history! we store 0 data the convo is not recorded so Wallet insights Delivery to Email is not enabled to protect your privacy unless you enable it manually with our incoming feature of Enable Email Delivery for Wallet.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 font-bold">2.</span>
                  <span>Voice & Chat With your MetaMask Wallet AI from our easy to access Interface</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 font-bold">3.</span>
                  <span>Real time web3 research & insights powered by Coingecko</span>
                </li>
              </ul>
              <div className="mt-6 flex justify-center">
                <button className="bg-green-400 text-black rounded-lg font-bold hover:bg-green-500 transition-colors px-5 py-3">
                  Be Ready
                </button>
              </div>
            </div>
            </div>

            <div className="w-full md:w-1/2">
              <div className="bg-[#232946] rounded-2xl shadow-xl p-5 w-fit mx-auto">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 bg-green-400 rounded-xl flex items-center justify-center">
                    <Target className="text-black w-8 h-8 p-1" />
                  </div>
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 text-center">
                  PHASE 1 - BETA WAITLIST 22ND JULY 2025
                </h2>
                <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-6 text-center">
                  Waitlist Subscribers Get Benefits
                </h3>
                <ul className="space-y-4 text-white text-left max-w-lg">
                  <li className="flex items-start">
                    <span>1 Minute to Test Vocal Web3 AI on Real Time Web3 Research</span>
                  </li>
                  <li className="flex items-start">
                    <span>50% off Alpha Pro Subscription Plan for lifetime the Coupon will be sent to your Email upon Alpha Pro Plan release</span>
                  </li>
                </ul>
                <div className="mt-6 flex justify-center">
                  <button 
                    onClick={() => setIsWaitlistOpen(true)}
                    className="bg-green-400 text-black rounded-lg font-bold hover:bg-green-500 transition-colors px-5 py-3"
                  >
                    Current
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="max-w-7xl w-full text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8">
            About Vocal Web3
          </h2>
          <h3 className="text-xl md:text-2xl lg:text-3xl text-green-400 font-semibold mb-8">
            Pioneering Voice-First Crypto
          </h3>
          <p className="text-white text-left text-lg md:text-xl mb-8 max-w-4xl mx-auto">
            At Giuliano Agentic we're building the future where Crypto Assets Management is Fast & Accessible without complex Interface Learning Curves
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <button className="bg-green-400 text-black rounded-lg font-bold hover:bg-green-500 transition-colors px-5 py-3">
              Try Demo
            </button>
            <button 
              onClick={() => setIsWaitlistOpen(true)}
              className="bg-transparent border-2 border-green-400 text-green-400 rounded-lg font-bold hover:bg-green-400 hover:text-black transition-colors px-5 py-3"
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10 bg-[#1a1f33]">
        <div className="w-full text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-12">
            We follow these coins
          </h2>
          <p className="text-white text-left text-lg md:text-xl mb-12 max-w-4xl mx-auto">
            Step 1 Connect your existing Wallet Step 2 Claim your Agent's Digits No complex setup required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-[#232946] rounded-xl text-center px-5 py-3 w-fit">
              <h3 className="text-white font-bold text-xl">USDC</h3>
            </div>
            <div className="bg-[#232946] rounded-xl text-center px-5 py-3 w-fit">
              <h3 className="text-white font-bold text-xl">USDT</h3>
            </div>
            <div className="bg-[#232946] rounded-xl text-center px-5 py-3 w-fit">
              <h3 className="text-white font-bold text-xl">Ethereum</h3>
            </div>
            <div className="bg-[#232946] rounded-xl text-center px-5 py-3 w-fit">
              <h3 className="text-white font-bold text-xl">Bitcoin</h3>
            </div>
            <div className="bg-[#232946] rounded-xl text-center px-5 py-3 w-fit">
              <h3 className="text-white font-bold text-xl">Solana</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="max-w-7xl w-full">
          <div className="bg-[#232946] rounded-2xl shadow-xl p-5 w-fit mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-green-400 rounded-xl flex items-center justify-center">
                <Lock className="text-black w-8 h-8 p-1" />
              </div>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-green-400 mb-4 text-center">
              SECURITY
            </h2>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-6 text-center">
              Full Innovation
            </h3>
            <p className="text-white text-left text-lg mb-6 max-w-3xl">
              We're in process to Self Host our Database & some of our systems to keep your private data private, We'll always be transparent on data with you 100% we only store what it needed to comply with the Laws on Web3 & Data around the World
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10 bg-[#1a1f33]">
        <div className="max-w-7xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="bg-[#232946] rounded-2xl shadow-xl p-5 w-fit mx-auto">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-green-400 rounded-xl flex items-center justify-center">
                  <Mic className="text-black w-8 h-8 p-1" />
                </div>
              </div>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-4 text-center">
                Just Call your Web3 Banking Agent's Digits
              </h3>
              <p className="text-white text-left text-lg mb-4 max-w-lg">
                Conversations are so Simple & Fast with Vocal Web3 AI
              </p>
            </div>

            <div className="bg-[#232946] rounded-2xl shadow-xl p-5 w-fit mx-auto">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-green-400 rounded-xl flex items-center justify-center">
                  <User className="text-black w-8 h-8 p-1" />
                </div>
              </div>
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-4 text-center">
                This Ain't an Inhuman Bot
              </h3>
              <p className="text-white text-left text-lg mb-4 max-w-lg">
                The Voice feels so Real its like chatting with a Human
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Email Delivery Section */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10">
        <div className="max-w-7xl w-full">
          <div className="bg-[#232946] rounded-2xl shadow-xl p-5 w-fit mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-green-400 rounded-xl flex items-center justify-center">
                <Mail className="text-black w-8 h-8 p-1" />
              </div>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">
              Post Web3 Real Time Research Delivery
            </h2>
            <p className="text-white text-left text-lg mb-6 max-w-3xl">
              Just ask your agent to send you the summarized list of your Web3 Research to your email
            </p>
          </div>
        </div>
      </section>

      {/* Beta Launch Details Section */}
      <section className="section min-h-screen flex items-center justify-center px-4 md:px-8 py-16 md:py-24 relative z-10 bg-[#1a1f33]">
        <div className="max-w-7xl w-full">
          <div className="bg-[#232946] rounded-2xl shadow-xl p-5 w-fit mx-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-green-400 rounded-xl flex items-center justify-center">
                <Rocket className="text-black w-8 h-8 p-1" />
              </div>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-green-400 mb-4 text-center">
              PHASE 2 - BETA LAUNCH
            </h2>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-6 text-center">
              We're releasing Beta V1 on 25th July 2025
            </h3>
            <ol className="space-y-4 text-white max-w-4xl text-left">
              <li className="flex items-start">
                <span className="mr-2 font-bold">1.</span>
                <span>Connect your existing Web3 Wallet to get real time insights on your Portfolio & Transactions history! we store 0 data the convo is not recorded so Wallet insights Delivery to Email is not enabled to protect your privacy unless you enable it manually with our incoming feature of Enable Email Delivery for Wallet.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 font-bold">2.</span>
                <span>Voice & Chat With your MetaMask Wallet AI from our easy to access Interface</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2 font-bold">3.</span>
                <span>Real time web3 research & insights powered by Coingecko</span>
              </li>
            </ol>
            <div className="mt-8 flex justify-center">
              <button 
                onClick={() => setIsWaitlistOpen(true)}
                className="bg-green-400 text-black rounded-xl font-bold hover:bg-green-500 transition-colors px-5 py-3"
              >
                Sign up to waitlist now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Waitlist Overlay */}
      {isWaitlistOpen && <WaitlistOverlay onClose={() => setIsWaitlistOpen(false)} />}
    </div>
  );
};

export default HomePage;
