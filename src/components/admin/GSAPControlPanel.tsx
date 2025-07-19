/**
 * GSAP Admin Control Panel - Real-time Animation Controls with High-FPS Support
 * Why: Provides live control over GSAP horizontal scroll parameters for debugging and optimization
 * How: Uses React state and GSAP's updateTo() method for real-time parameter updates
 */

import React, { useState, useEffect } from 'react';
import { gsap, ScrollTrigger } from '../../utils/gsap-config';
import { 
  Settings, 
  Play, 
  Pause, 
  RotateCcw, 
  Eye, 
  EyeOff,
  Zap,
  Monitor
} from 'lucide-react';
import { 
  PerformanceLevel, 
  initializeHighFPS, 
  FPSMonitor,
  createHighPerformanceTimeline 
} from '../../utils/high-fps-config';

interface GSAPControlPanelProps {
  isVisible?: boolean;
  onToggleVisibility?: () => void;
}

interface GSAPSettings {
  speed: number;
  snap: boolean;
  ease: string;
  anticipatePin: number;
  markers: boolean;
  scrub: number | boolean;
  snapDuration: number;
  snapDelay: number;
}

interface HighFPSSettings {
  performanceLevel: PerformanceLevel;
  targetFPS: number;
  currentFPS: number;
  isMonitoring: boolean;
}

export const GSAPControlPanel: React.FC<GSAPControlPanelProps> = ({
  isVisible = false,
  onToggleVisibility
}) => {
  const [settings, setSettings] = useState<GSAPSettings>({
    speed: 1,
    snap: true,
    ease: 'none',
    anticipatePin: 1,
    markers: false,
    scrub: 1,
    snapDuration: 0.5,
    snapDelay: 0.1
  });

  const [highFPSSettings, setHighFPSSettings] = useState<HighFPSSettings>({
    performanceLevel: PerformanceLevel.HIGH,
    targetFPS: 120, // Default to 120 FPS for optimal balance
    currentFPS: 60,
    isMonitoring: false
  });

  const [fpsMonitor, setFpsMonitor] = useState<FPSMonitor | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);
  const [progress, setProgress] = useState(0);

  // Available easing options
  const easeOptions = [
    'none',
    'power1.out',
    'power2.out',
    'power3.out',
    'back.out(1.7)',
    'elastic.out(1, 0.3)',
    'bounce.out'
  ];

  // Handle performance level changes
  const handlePerformanceLevelChange = (level: PerformanceLevel) => {
    const fpsTargets = {
      [PerformanceLevel.STANDARD]: 60,
      [PerformanceLevel.HIGH]: 120,
      [PerformanceLevel.ULTRA]: 240,
      [PerformanceLevel.EXTREME]: 480
    };
    
    setHighFPSSettings(prev => ({
      ...prev,
      performanceLevel: level,
      targetFPS: fpsTargets[level]
    }));
    
    initializeHighFPS(level);
  };

  // Get FPS indicator color
  const getFPSColor = () => {
    const ratio = highFPSSettings.currentFPS / highFPSSettings.targetFPS;
    if (ratio >= 0.9) return '#10b981'; // Green
    if (ratio >= 0.7) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  // Update GSAP settings in real-time
  const updateGSAPSettings = (newSettings: Partial<GSAPSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);

    // Find and update existing ScrollTrigger instances
    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.vars.trigger?.classList?.contains('horizontal-scroll-wrapper')) {
        // Update scrub
        if ('scrub' in newSettings) {
          trigger.vars.scrub = updatedSettings.scrub;
        }
        
        // Update snap
        if ('snap' in newSettings || 'snapDuration' in newSettings || 'snapDelay' in newSettings) {
          trigger.vars.snap = updatedSettings.snap ? {
            snapTo: 1 / 3, // 4 sections - 1
            duration: { min: 0.2, max: updatedSettings.snapDuration },
            delay: updatedSettings.snapDelay,
            ease: "power2.inOut"
          } : undefined;
        }

        // Update markers
        if ('markers' in newSettings) {
          trigger.vars.markers = updatedSettings.markers;
        }

        // Refresh the trigger
        trigger.refresh();
      }
    });

    // Update animation ease for existing tweens
    if ('ease' in newSettings) {
      gsap.globalTimeline.getChildren().forEach((tween: any) => {
        if (tween.vars?.scrollTrigger) {
          tween.vars.ease = updatedSettings.ease;
        }
      });
    }
  };

  // Control playback
  const togglePlayback = () => {
    if (isPlaying) {
      gsap.globalTimeline.pause();
      setIsPlaying(false);
    } else {
      gsap.globalTimeline.play();
      setIsPlaying(true);
    }
  };

  // Reset all animations
  const resetAnimations = () => {
    ScrollTrigger.refresh();
    gsap.globalTimeline.restart();
    setIsPlaying(true);
  };

  // Jump to specific section
  const jumpToSection = (sectionIndex: number) => {
    const targetProgress = sectionIndex / 3; // 4 sections total
    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.vars.trigger?.classList?.contains('horizontal-scroll-wrapper')) {
        gsap.to(window, {
          duration: 1,
          scrollTo: {
            y: trigger.start + (trigger.end - trigger.start) * targetProgress,
            autoKill: false
          },
          ease: "power2.inOut"
        });
      }
    });
  };

  // Initialize FPS monitoring
  useEffect(() => {
    if (isVisible && !fpsMonitor) {
      const monitor = new FPSMonitor((fps) => {
        setHighFPSSettings(prev => ({ ...prev, currentFPS: Math.round(fps) }));
      });
      setFpsMonitor(monitor);
      setHighFPSSettings(prev => ({ ...prev, isMonitoring: true }));
    }

    return () => {
      if (fpsMonitor) {
        fpsMonitor.stop();
      }
    };
  }, [isVisible]);

  // Monitor scroll progress
  useEffect(() => {
    const updateProgress = () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger?.classList?.contains('horizontal-scroll-wrapper')) {
          const prog = trigger.progress || 0;
          setProgress(prog);
          setCurrentSection(Math.round(prog * 3));
        }
      });
    };

    const interval = setInterval(updateProgress, 100);
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) {
    return null; // No longer show the floating settings button
  }

  return (
    <div className="fixed top-4 right-4 z-50 bg-black/90 backdrop-blur-sm text-white p-6 rounded-xl border border-white/20 w-80 max-h-[90vh] overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Zap className="w-5 h-5" />
          High-FPS GSAP Control
        </h3>
        <button
          onClick={onToggleVisibility}
          className="text-white/60 hover:text-white transition-colors"
        >
          <EyeOff className="w-4 h-4" />
        </button>
      </div>

      {/* FPS Monitor */}
      <div className="mb-6 p-4 bg-gray-800/50 rounded-lg border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium flex items-center gap-2">
            <Monitor className="w-4 h-4" />
            Performance Monitor
          </span>
          <div className="flex items-center gap-2">
            <span 
              style={{ color: getFPSColor() }} 
              className="font-mono text-lg font-bold"
            >
              {highFPSSettings.currentFPS} FPS
            </span>
            <span className="text-gray-400 text-sm">/ {highFPSSettings.targetFPS}</span>
          </div>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="h-2 rounded-full transition-all duration-300"
            style={{ 
              width: `${Math.min((highFPSSettings.currentFPS / highFPSSettings.targetFPS) * 100, 100)}%`,
              backgroundColor: getFPSColor()
            }}
          />
        </div>
      </div>

      {/* Performance Level */}
      <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Performance Level</h4>
        <select
          value={highFPSSettings.performanceLevel}
          onChange={(e) => handlePerformanceLevelChange(e.target.value as PerformanceLevel)}
          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white"
        >
          <option value={PerformanceLevel.STANDARD}>Standard (60 FPS) - Compatible</option>
          <option value={PerformanceLevel.HIGH}>High (120 FPS) - Recommended ⭐</option>
          <option value={PerformanceLevel.ULTRA}>Ultra (240 FPS) - High-end displays</option>
          <option value={PerformanceLevel.EXTREME}>Extreme (480 FPS) - Experimental</option>
        </select>
        <p className="text-xs text-gray-400 mt-1">
          120 FPS provides the best balance of smoothness and compatibility
        </p>
      </div>

      {/* Playback Controls */}
      <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Playback Controls</h4>
        <div className="flex gap-2">
          <button
            onClick={togglePlayback}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={resetAnimations}
            className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 px-3 py-2 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Progress Info */}
      <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Progress</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Current Section:</span>
            <span>{currentSection + 1}/4</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Progress:</span>
            <span>{(progress * 100).toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Section Navigation */}
      <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Jump to Section</h4>
        <div className="grid grid-cols-4 gap-1">
          {['Demo', 'Features', 'Roadmap', 'About'].map((section, index) => (
            <button
              key={section}
              onClick={() => jumpToSection(index)}
              className={`px-2 py-1 text-xs rounded transition-colors ${
                currentSection === index 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
              }`}
            >
              {section}
            </button>
          ))}
        </div>
      </div>

      {/* Animation Settings */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium">Animation Settings</h4>
        
        {/* Speed/Scrub */}
        <div>
          <label className="block text-xs text-gray-300 mb-1">
            Scrub Speed: {typeof settings.scrub === 'number' ? settings.scrub : 'true'}
          </label>
          <input
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={typeof settings.scrub === 'number' ? settings.scrub : 1}
            onChange={(e) => updateGSAPSettings({ scrub: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        {/* Ease */}
        <div>
          <label className="block text-xs text-gray-300 mb-1">Ease</label>
          <select
            value={settings.ease}
            onChange={(e) => updateGSAPSettings({ ease: e.target.value })}
            className="w-full bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm"
          >
            {easeOptions.map(ease => (
              <option key={ease} value={ease}>{ease}</option>
            ))}
          </select>
        </div>

        {/* Snap Duration */}
        <div>
          <label className="block text-xs text-gray-300 mb-1">
            Snap Duration: {settings.snapDuration}s
          </label>
          <input
            type="range"
            min="0.1"
            max="2"
            step="0.1"
            value={settings.snapDuration}
            onChange={(e) => updateGSAPSettings({ snapDuration: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        {/* Snap Delay */}
        <div>
          <label className="block text-xs text-gray-300 mb-1">
            Snap Delay: {settings.snapDelay}s
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={settings.snapDelay}
            onChange={(e) => updateGSAPSettings({ snapDelay: parseFloat(e.target.value) })}
            className="w-full"
          />
        </div>

        {/* Toggles */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={settings.snap}
              onChange={(e) => updateGSAPSettings({ snap: e.target.checked })}
              className="rounded"
            />
            Enable Snap
          </label>
          
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={settings.markers}
              onChange={(e) => updateGSAPSettings({ markers: e.target.checked })}
              className="rounded"
            />
            Show Debug Markers
          </label>
        </div>
      </div>

      {/* Performance Tips */}
      <div className="mb-6 p-3 bg-gray-800/30 rounded border border-white/10">
        <div className="text-xs font-medium text-blue-400 mb-2 flex items-center gap-1">
          💡 High-FPS Optimization Tips
        </div>
        <ul className="text-xs text-gray-400 space-y-1">
          <li>• Use hardware acceleration (transform3d)</li>
          <li>• Minimize DOM manipulations during animations</li>
          <li>• Reduce visual complexity for smoother performance</li>
          <li>• Enable GPU acceleration in browser settings</li>
        </ul>
      </div>

      {/* Debug Info */}
      <div className="mt-6 pt-4 border-t border-gray-700">
        <h4 className="text-xs font-medium text-gray-400 mb-2">Debug Info</h4>
        <div className="text-xs text-gray-500 space-y-1">
          <div>ScrollTriggers: {ScrollTrigger.getAll().length}</div>
          <div>Active Tweens: {gsap.globalTimeline.getChildren().length}</div>
          <div>Target FPS: {highFPSSettings.targetFPS}</div>
          <div>Performance Level: {highFPSSettings.performanceLevel}</div>
          <div>Monitoring: {highFPSSettings.isMonitoring ? 'Active' : 'Inactive'}</div>
        </div>
      </div>
    </div>
  );
};