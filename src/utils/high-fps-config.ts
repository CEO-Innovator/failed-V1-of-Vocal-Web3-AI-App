/**
 * High-Performance GSAP Configuration for 240FPS+ Web Applications
 * Why: Maximizes frame rate for ultra-smooth animations and interactions
 * How: Optimizes GSAP settings, browser rendering, and hardware acceleration
 */

import { gsap } from 'gsap';

/**
 * Performance optimization levels - simplified for device refresh rate matching
 */
export enum PerformanceLevel {
  STANDARD = '60fps',
  HIGH = '120fps'
}

/**
 * High-FPS configuration interface
 */
interface HighFPSConfig {
  targetFPS: number;
  useRAF: boolean;
  forceHardwareAcceleration: boolean;
  optimizeScrollTrigger: boolean;
  reducedMotion: boolean;
  batchUpdates: boolean;
}

/**
 * Get optimal configuration for target FPS
 * Why: Simple mapping - 60Hz displays get 60fps, 120Hz displays get 120fps
 */
export const getHighFPSConfig = (level: PerformanceLevel): HighFPSConfig => {
  const configs: Record<PerformanceLevel, HighFPSConfig> = {
    [PerformanceLevel.STANDARD]: {
      targetFPS: 60,
      useRAF: false,
      forceHardwareAcceleration: true,
      optimizeScrollTrigger: false,
      reducedMotion: false,
      batchUpdates: false
    },
    [PerformanceLevel.HIGH]: {
      targetFPS: 120,
      useRAF: true,
      forceHardwareAcceleration: true,
      optimizeScrollTrigger: true,
      reducedMotion: false,
      batchUpdates: true
    }
  };

  return configs[level];
};

/**
 * Initialize high-FPS optimizations
 * Why: Simple setup for 60fps or 120fps based on device refresh rate
 */
export const initializeHighFPS = (level: PerformanceLevel = PerformanceLevel.STANDARD): void => {
  const config = getHighFPSConfig(level);
  
  console.log(`🚀 Initializing ${level} mode (Target: ${config.targetFPS}fps)`);

  // 1. GSAP Performance Optimizations
  gsap.config({
    force3D: true,
    nullTargetWarn: false,
    // Removed trialWarn as it's not a valid GSAP config property
    autoSleep: 60
  });

  // 2. Set GSAP ticker to target FPS
  if (config.useRAF) {
    gsap.ticker.fps(config.targetFPS);
    gsap.ticker.lagSmoothing(0); // Alternative approach to optimize RAF handling
  }

  // 3. Force hardware acceleration on body
  if (config.forceHardwareAcceleration) {
    gsap.set(document.body, {
      force3D: true,
      transformPerspective: 1000,
      backfaceVisibility: 'hidden',
      willChange: 'transform'
    });
  }

  // 4. Optimize CSS for target FPS
  const style = document.createElement('style');
  style.textContent = `
    * {
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeSpeed;
    }
    
    body {
      transform: translateZ(0);
      -webkit-transform: translateZ(0);
      will-change: transform;
      contain: layout style paint;
    }
    
    .high-fps-element {
      will-change: transform, opacity;
      transform: translateZ(0);
      -webkit-transform: translateZ(0);
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      perspective: 1000px;
      -webkit-perspective: 1000px;
    }
    
    .scroll-container {
      contain: layout style paint;
      will-change: transform;
      transform: translateZ(0);
    }
  `;
  document.head.appendChild(style);

  console.log(`✅ High-FPS optimizations applied for ${level} mode`);
};

/**
 * Create high-performance GSAP timeline
 * Why: Optimized timeline settings for maximum FPS
 */
export const createHighFPSTimeline = () => {
  return gsap.timeline({
    defaults: {
      force3D: true,
      ease: 'none',
      duration: 0.016, // ~60fps base duration
    },
    smoothChildTiming: true,
    autoRemoveChildren: true
  });
};

/**
 * High-performance scroll trigger configuration
 * Why: Optimizes ScrollTrigger for high FPS scenarios
 */
export const createHighFPSScrollTrigger = (config: any) => {
  return {
    ...config,
    refreshPriority: 1,
    invalidateOnRefresh: true,
    fastScrollEnd: true,
    normalizeScroll: false,
    ignoreMobileResize: true,
    anticipatePin: 0.1,
    scrub: 0.1, // Minimal scrub for responsiveness
  };
};

/**
 * Monitor actual FPS performance
 * Why: Provides real-time FPS monitoring for optimization
 */
export class FPSMonitor {
  private frames = 0;
  private lastTime = performance.now();
  private fps = 0;
  private callback?: (fps: number) => void;
  private rafId?: number;

  constructor(callback?: (fps: number) => void) {
    this.callback = callback;
    this.start();
  }

  private tick = () => {
    this.frames++;
    const now = performance.now();
    
    if (now >= this.lastTime + 1000) {
      this.fps = Math.round((this.frames * 1000) / (now - this.lastTime));
      this.frames = 0;
      this.lastTime = now;
      
      if (this.callback) {
        this.callback(this.fps);
      }
    }
    
    this.rafId = requestAnimationFrame(this.tick);
  };

  start() {
    this.rafId = requestAnimationFrame(this.tick);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
  }

  getCurrentFPS(): number {
    return this.fps;
  }
}

/**
 * Detect display refresh rate
 * Why: Automatically adapts to user's display capabilities
 */
export const detectRefreshRate = (): Promise<number> => {
  return new Promise((resolve) => {
    let start = performance.now();
    let frames = 0;
    
    const tick = () => {
      frames++;
      const now = performance.now();
      
      if (now - start >= 1000) {
        resolve(frames);
      } else {
        requestAnimationFrame(tick);
      }
    };
    
    requestAnimationFrame(tick);
  });
};

/**
 * Auto-optimize performance based on device refresh rate
 * Simple mapping: 60Hz → 60fps, 120Hz → 120fps
 */
export const autoOptimizePerformance = async (): Promise<PerformanceLevel> => {
  try {
    const refreshRate = await detectRefreshRate();
    
    console.log(`🔍 Device Analysis:
      - Refresh Rate: ${refreshRate}Hz
      - CPU Cores: ${navigator.hardwareConcurrency}
    `);
    
    // Simple mapping: match device refresh rate to target FPS
    if (refreshRate >= 120) {
      console.log('📱 120Hz display detected → Setting 120fps target');
      return PerformanceLevel.HIGH; // 120fps for 120Hz displays
    } else {
      console.log('📱 60Hz display detected → Setting 60fps target');
      return PerformanceLevel.STANDARD; // 60fps for 60Hz displays
    }
  } catch (error) {
    console.warn('Failed to detect refresh rate, defaulting to 60fps:', error);
    return PerformanceLevel.STANDARD; // Default to 60fps
  }
};

export default {
  PerformanceLevel,
  initializeHighFPS,
  createHighFPSTimeline,
  createHighFPSScrollTrigger,
  FPSMonitor,
  detectRefreshRate,
  autoOptimizePerformance
};