/**
 * GSAP-Native Horizontal Scroll Hook - Next-Gen Sideways Experience
 * Why: Creates revolutionary user-centric horizontal scrolling using GSAP's best practices
 * How: Leverages GSAP ScrollTrigger, proper TypeScript types, and performance optimizations
 */

import React, { useRef, useCallback, useMemo } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../utils/gsap-config';

// GSAP-compliant TypeScript interfaces
interface GSAPHorizontalScrollOptions {
  sectionCount: number;
  speed?: number;
  snap?: boolean;
  indicators?: boolean;
  ease?: string;
  anticipatePin?: number;
}

interface HorizontalScrollReturn {
  containerRef: React.RefObject<HTMLDivElement | null>;
  registerSection: (element: HTMLElement | null, index: number) => void;
  scrollToSection: (index: number) => void;
  getCurrentSection: () => number;
  getProgress: () => number;
  sectionsCount: number;
}

/**
 * GSAP-Native Horizontal Scroll Hook
 * Why: Provides enterprise-grade horizontal scrolling with GSAP best practices
 * How: Uses proper GSAP types, ScrollTrigger patterns, and performance optimizations
 */
export const useHorizontalScroll = (options: GSAPHorizontalScrollOptions): HorizontalScrollReturn => {
  const {
    sectionCount,
    speed = 1,
    snap = true,
    indicators = false,
    ease = "none",
    anticipatePin = 1
  } = options;

  // GSAP-compliant refs with proper typing
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<Map<number, HTMLElement>>(new Map());
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const currentSectionRef = useRef<number>(0);
  const progressRef = useRef<number>(0);

  // Memoized section registration for performance
  const registerSection = useCallback((element: HTMLElement | null, index: number): void => {
    if (element && index >= 0 && index < sectionCount) {
      sectionsRef.current.set(index, element);
    } else if (!element && sectionsRef.current.has(index)) {
      sectionsRef.current.delete(index);
    }
  }, [sectionCount]);

  // GSAP-native scroll to section function
  const scrollToSection = useCallback((index: number): void => {
    if (index < 0 || index >= sectionCount || !containerRef.current) return;

    const container = containerRef.current;
    const sectionWidth = container.offsetWidth;
    const targetX = index * sectionWidth;

    gsap.to(window, {
      duration: 1.2,
      scrollTo: {
        y: targetX,
        autoKill: false
      },
      ease: "power2.inOut",
      onComplete: () => {
        currentSectionRef.current = index;
      }
    });
  }, [sectionCount]);

  // Get current section index
  const getCurrentSection = useCallback((): number => {
    return currentSectionRef.current;
  }, []);

  // Get scroll progress (0-1)
  const getProgress = useCallback((): number => {
    return progressRef.current;
  }, []);

  // Memoized sections array for GSAP
  const sectionsArray = useMemo(() => {
    const sections: HTMLElement[] = [];
    for (let i = 0; i < sectionCount; i++) {
      const section = sectionsRef.current.get(i);
      if (section) sections.push(section);
    }
    return sections;
  }, [sectionCount]);

  // GSAP useGSAP hook with proper cleanup and error handling
  useGSAP(() => {
    if (!containerRef.current || sectionsArray.length === 0) return;

    const container = containerRef.current!;
    const sections = sectionsArray as HTMLElement[];

    try {
      // GSAP-native horizontal scroll setup
      const totalWidth = sections.length * window.innerWidth;
      
      // Set container for horizontal layout
      gsap.set(container, {
        width: totalWidth,
        height: "100vh",
        display: "flex",
        flexDirection: "row"
      });

      // Set each section width
      gsap.set(sections, {
        width: window.innerWidth,
        height: "100vh",
        flexShrink: 0
      });

      // Create main horizontal scroll animation
      const horizontalTween = gsap.to(sections as HTMLElement[], {
        xPercent: -100 * (sections.length - 1),
        ease: ease,
        scrollTrigger: {
          trigger: container,
          pin: true,
          scrub: speed,
          snap: snap ? {
              snapTo: 1 / (sections.length - 1),
              duration: { min: 0.2, max: 0.8 },
              delay: 0.1,
              ease: "power2.inOut"
            } : undefined,
          end: () => `+=${totalWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
          anticipatePin: anticipatePin,
          markers: indicators,
          onUpdate: (self: ScrollTrigger) => {
            const progress = self.progress || 0;
            progressRef.current = progress;
            currentSectionRef.current = Math.round(progress * (sections.length - 1));
            
            // Update CSS custom property for indicators
            document.documentElement.style.setProperty('--scroll-progress', progress.toString());
          },
          onRefresh: () => {
            // Recalculate on window resize
            const newTotalWidth = sections.length * window.innerWidth;
            gsap.set(container, { width: newTotalWidth });
            gsap.set(sections, { width: window.innerWidth });
          }
        }
      });

      // Store ScrollTrigger reference for cleanup
      scrollTriggerRef.current = horizontalTween.scrollTrigger as ScrollTrigger;

      // GSAP-native section animations
      sections.forEach((section) => {
        // Entrance animations for elements with data-animate
        const animatedElements = section.querySelectorAll('[data-animate]') as NodeListOf<HTMLElement>;
        if (animatedElements.length > 0) {
          gsap.fromTo(animatedElements, 
            {
              opacity: 0,
              y: 60,
              scale: 0.8,
              rotationY: -15
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotationY: 0,
              duration: 1,
              stagger: 0.15,
              ease: "back.out(1.7)",
              scrollTrigger: {
                trigger: section,
                start: "left 75%",
                end: "left 25%",
                containerAnimation: horizontalTween,
                toggleActions: "play none none reverse"
              }
            }
          );
        }

        // Text reveal animations
        const headings = section.querySelectorAll('h1, h2, h3, h4, h5, h6') as NodeListOf<HTMLElement>;
        headings.forEach((heading: HTMLElement) => {
          const text = heading.textContent;
          if (text) {
            // Split text into characters for animation
            const chars = text.split('').map(char => 
              char === ' ' ? ' ' : `<span class="char">${char}</span>`
            ).join('');
            heading.innerHTML = chars;
            
            const charElements = heading.querySelectorAll<HTMLElement>('.char');
            if (charElements.length > 0) {
              gsap.fromTo(charElements, 
                {
                  opacity: 0,
                  y: 30,
                  rotationX: -90
                },
                {
                  opacity: 1,
                  y: 0,
                  rotationX: 0,
                  duration: 0.8,
                  stagger: 0.03,
                  ease: "back.out(1.7)",
                  scrollTrigger: {
                    trigger: heading,
                    start: "left 70%",
                    containerAnimation: horizontalTween,
                    toggleActions: "play none none reverse"
                  }
                }
              );
            }
          }
        });

        // Interactive button effects
        const interactiveElements = section.querySelectorAll('button, a, [data-interactive]') as NodeListOf<HTMLElement>;
        interactiveElements.forEach((element: HTMLElement) => {
          // Magnetic hover effect
          const handleMouseEnter = () => {
            gsap.to(element, {
              scale: 1.05,
              duration: 0.3,
              ease: "power2.out"
            });
          };

          const handleMouseMove = (e: MouseEvent) => {
            const rect = element.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) * 0.2;
            const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
            
            gsap.to(element, {
              x: x,
              y: y,
              duration: 0.3,
              ease: "power2.out"
            });
          };

          const handleMouseLeave = () => {
            gsap.to(element, {
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.5,
              ease: "elastic.out(1, 0.3)"
            });
          };

          element.addEventListener('mouseenter', handleMouseEnter);
          element.addEventListener('mousemove', handleMouseMove);
          element.addEventListener('mouseleave', handleMouseLeave);
        });

        // Parallax background elements
        const parallaxElements = section.querySelectorAll('[data-parallax]') as NodeListOf<HTMLElement>;
        parallaxElements.forEach((element: HTMLElement) => {
          const speed = parseFloat(element.dataset.parallax || '0.5');
          gsap.to(element, {
            x: -200 * speed,
            scrollTrigger: {
              trigger: section,
              start: "left right",
              end: "right left",
              containerAnimation: horizontalTween,
              scrub: 1
            }
          });
        });
      });

      // Cleanup function
      return () => {
        if (scrollTriggerRef.current) {
          scrollTriggerRef.current.kill();
        }
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      };

    } catch (error) {
      console.error('GSAP Horizontal Scroll Error:', error);
    }
  }, { dependencies: [sectionsArray, speed, snap, ease, anticipatePin, indicators], scope: containerRef });

  return {
    containerRef,
    registerSection,
    scrollToSection,
    getCurrentSection,
    getProgress,
    sectionsCount: sectionCount
  };
};

/**
 * GSAP-Native Horizontal Scroll Progress Indicator
 * Why: Provides visual feedback for horizontal scroll progress
 * How: Uses CSS custom properties updated by GSAP ScrollTrigger
 */
export const HorizontalScrollIndicator: React.FC = () => {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none">
      <div className="bg-black/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
        <div className="flex items-center space-x-3">
          <div className="w-2 h-2 bg-white/40 rounded-full"></div>
          <div 
            className="h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full transition-all duration-300 ease-out"
            style={{
              width: `calc(var(--scroll-progress, 0) * 120px)`,
              minWidth: '4px'
            }}
          ></div>
          <div className="w-2 h-2 bg-white/40 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};