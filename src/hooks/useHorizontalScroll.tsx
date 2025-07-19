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

    const sectionWidth = window.innerWidth;
    const targetScrollY = index * sectionWidth;

    gsap.to(window, {
      duration: 1.2,
      scrollTo: {
        y: targetScrollY,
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
    const wrapper = container.parentElement;

    if (!wrapper) return;

    try {
      // Clear any existing ScrollTriggers
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      
      // GSAP-native horizontal scroll setup
      const totalWidth = sections.length * window.innerWidth;
      
      // Set body height for vertical scroll simulation
      gsap.set("body", { 
        height: totalWidth,
        overflow: "visible"
      });
      
      // Set container for horizontal layout
      gsap.set(container, {
        width: totalWidth,
        height: "100vh",
        display: "flex",
        flexDirection: "row",
        position: "relative"
      });

      // Set each section width and position
      gsap.set(sections, {
        width: window.innerWidth,
        height: "100vh",
        flexShrink: 0,
        position: "relative"
      });

      // Create main horizontal scroll animation using ScrollTrigger
      const horizontalTween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: ease,
        scrollTrigger: {
          trigger: wrapper,
          pin: true,
          scrub: speed,
          snap: snap ? {
              snapTo: 1 / (sections.length - 1),
              duration: { min: 0.2, max: 0.8 },
              delay: 0.1,
              ease: "power2.inOut"
            } : undefined,
          start: "top top",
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
            gsap.set("body", { height: newTotalWidth });
            gsap.set(container, { width: newTotalWidth });
            gsap.set(sections, { width: window.innerWidth });
          }
        }
      });

      // Store ScrollTrigger reference for cleanup
      scrollTriggerRef.current = horizontalTween.scrollTrigger as ScrollTrigger;

      // Force ScrollTrigger refresh after setup
      ScrollTrigger.refresh();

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
            // Split text into characters for typewriter animation
            const chars = text.split('').map(char => 
              char === ' ' ? ' ' : `<span class="char" style="opacity:0">${char}</span>`
            ).join('');
            heading.innerHTML = chars + '<span class="cursor">|</span>';
            
            const charElements = heading.querySelectorAll<HTMLElement>('.char');
            const cursor = heading.querySelector<HTMLElement>('.cursor');
            if (charElements.length > 0 && cursor) {
              // Typewriter animation
              gsap.timeline({
                scrollTrigger: {
                  trigger: heading,
                  start: "left 70%",
                  containerAnimation: horizontalTween,
                  toggleActions: "play none none reverse"
                }
              })
              .to(charElements, {
                opacity: 1,
                duration: 0.05,
                stagger: 0.05,
                ease: "none",
                onStart: () => {
                  gsap.to(cursor, { opacity: 0.5, repeat: -1, yoyo: true, duration: 0.5 });
                }
              })
              .to(cursor, { opacity: 0, duration: 0.2 }, ">");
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

// HorizontalScrollIndicator component moved to src/components/shared/HorizontalScrollIndicator.tsx
// to maintain Fast Refresh compatibility (hooks and components should be in separate files)