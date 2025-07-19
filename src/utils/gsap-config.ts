/**
 * GSAP Configuration and Plugin Registration
 * Centralizes all GSAP plugins for the Vocal Web3 application
 * Why: Ensures consistent animation setup across all components
 */

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

// Core Animation Plugins
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { Draggable } from "gsap/Draggable";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { CSSRulePlugin } from "gsap/CSSRulePlugin";

// Premium Plugins (now 100% FREE!)
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { MotionPathHelper } from "gsap/MotionPathHelper";
import { GSDevTools } from "gsap/GSDevTools";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { Physics2DPlugin } from "gsap/Physics2DPlugin";
import { PixiPlugin } from "gsap/PixiPlugin";
import { Observer } from "gsap/Observer";
import { Flip } from "gsap/Flip";
import { EaselPlugin } from "gsap/EaselPlugin";

// Easing Plugins
import { RoughEase, ExpoScaleEase, SlowMo } from "gsap/EasePack";
import { CustomEase } from "gsap/CustomEase";
import { CustomBounce } from "gsap/CustomBounce";
import { CustomWiggle } from "gsap/CustomWiggle";

// High-FPS Performance Optimizations
import { 
  initializeHighFPS, 
  autoOptimizePerformance, 
  PerformanceLevel,
  FPSMonitor 
} from './high-fps-config';

/**
 * Register all GSAP plugins for use throughout the application
 * Why: Prevents tree-shaking issues and ensures all plugins are available
 * Following GSAP team's recommendation to register all plugins at once
 */
export const initializeGSAP = async () => {
  try {
    // Register ALL plugins at once (GSAP team's recommended approach)
    gsap.registerPlugin(
      // React Integration
      useGSAP,
      
      // Core Plugins
      ScrollTrigger,
      TextPlugin,
      Draggable,
      ScrollToPlugin,
      CSSRulePlugin,
      Observer,
      Flip,
      
      // Premium Plugins (now 100% FREE!)
      SplitText,
      DrawSVGPlugin,
      ScrambleTextPlugin,
      MorphSVGPlugin,
      MotionPathPlugin,
      MotionPathHelper,
      GSDevTools,
      InertiaPlugin,
      Physics2DPlugin,
      PixiPlugin,
      EaselPlugin,
      
      // Easing Plugins
      RoughEase,
      ExpoScaleEase,
      SlowMo,
      CustomEase,
      CustomBounce,
      CustomWiggle
    );

    // Auto-detect and optimize for high FPS
    const optimalLevel = await autoOptimizePerformance();
    initializeHighFPS(optimalLevel);

    // Initialize FPS monitoring in development
    if (process.env.NODE_ENV === 'development') {
      const fpsMonitor = new FPSMonitor((fps) => {
        console.log(`🎯 Current FPS: ${fps} (Target: ${optimalLevel})`);
      });
      
      // Store monitor globally for debugging
      (window as any).fpsMonitor = fpsMonitor;
    }

    console.log(`✅ GSAP plugins initialized successfully with ${optimalLevel} optimization!`);
    console.log("🚀 All plugins are now 100% FREE!");
    
  } catch (error) {
    console.warn("⚠️ Some GSAP plugins failed to load:", error);
  }
};

/**
 * Export GSAP and useGSAP for use in components
 * Why: Provides a single import point for GSAP functionality
 */
export { gsap, useGSAP };

/**
 * Export specific plugins for direct use
 * Why: Allows components to access specific plugin functionality
 */
export {
  ScrollTrigger,
  TextPlugin,
  Draggable,
  ScrollToPlugin,
  CSSRulePlugin,
  SplitText,
  DrawSVGPlugin,
  ScrambleTextPlugin,
  Observer,
  Flip,
  CustomEase,
  RoughEase,
  GSDevTools
};