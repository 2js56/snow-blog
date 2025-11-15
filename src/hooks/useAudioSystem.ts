"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useStore } from "zustand";
import { audioStore } from "@/stores/audioStore";

export interface AudioEffect {
  id: string;
  url: string;
  volume: number;
  preload?: boolean;
}

export interface AudioSystemConfig {
  enabled: boolean;
  masterVolume: number;
  effectsVolume: number;
  bgmVolume: number;
}

export const AUDIO_EFFECTS = {
  click: {
    id: "click",
    url: "/audio/click.mp3",
    volume: 0.3,
    preload: true
  },
  hover: {
    id: "hover",
    url: "/audio/hover.mp3",
    volume: 0.2,
    preload: true
  },
  typewriter: {
    id: "typewriter",
    url: "/audio/typewriter.mp3",
    volume: 0.15,
    preload: false
  },
  success: {
    id: "success",
    url: "/audio/success.mp3",
    volume: 0.4,
    preload: true
  },
  error: {
    id: "error",
    url: "/audio/error.mp3",
    volume: 0.35,
    preload: true
  },
  iceCrack: {
    id: "iceCrack",
    url: "/audio/ice-crack.mp3",
    volume: 0.25,
    preload: false
  },
  snowFall: {
    id: "snowFall",
    url: "/audio/snow-fall.mp3",
    volume: 0.1,
    preload: false
  }
};

export const BGM_TRACKS = [
  {
    id: "frozen-terminal",
    name: "Frozen Terminal",
    url: "/audio/frozen-terminal.mp3",
    duration: 180, // 3 minutes
    bpm: 80
  },
  {
    id: "cyber-snow",
    name: "Cyber Snow",
    url: "/audio/cyber-snow.mp3",
    duration: 240, // 4 minutes
    bpm: 90
  },
  {
    id: "digital-winter",
    name: "Digital Winter",
    url: "/audio/digital-winter.mp3",
    duration: 300, // 5 minutes
    bpm: 75
  }
];

export function useAudioSystem() {
  const { config, setConfig } = useStore(audioStore);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioBuffersRef = useRef<Map<string, AudioBuffer>>(new Map());
  const activeSourcesRef = useRef<Map<string, AudioBufferSourceNode>>(new Map());
  const bgmSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const bgmGainNodeRef = useRef<GainNode | null>(null);

  // Initialize Web Audio API
  const initializeAudio = useCallback(async () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        
        // Create gain nodes
        gainNodeRef.current = audioContextRef.current.createGain();
        bgmGainNodeRef.current = audioContextRef.current.createGain();
        
        // Connect to destination
        gainNodeRef.current.connect(audioContextRef.current.destination);
        bgmGainNodeRef.current.connect(audioContextRef.current.destination);
        
        // Set initial volumes
        gainNodeRef.current.gain.value = config.enabled ? config.effectsVolume : 0;
        bgmGainNodeRef.current.gain.value = config.enabled ? config.bgmVolume : 0;
      }
      
      // Resume context if suspended
      if (audioContextRef.current.state === "suspended") {
        await audioContextRef.current.resume();
      }
    } catch (error) {
      console.error("Failed to initialize audio context:", error);
    }
  }, [config]);

  // Load audio buffer
  const loadAudioBuffer = useCallback(async (url: string): Promise<AudioBuffer | null> => {
    if (!audioContextRef.current) return null;
    
    try {
      // Check if already loaded
      if (audioBuffersRef.current.has(url)) {
        return audioBuffersRef.current.get(url)!;
      }
      
      const response = await fetch(url);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await audioContextRef.current.decodeAudioData(arrayBuffer);
      
      audioBuffersRef.current.set(url, audioBuffer);
      return audioBuffer;
    } catch (error) {
      console.error(`Failed to load audio buffer from ${url}:`, error);
      return null;
    }
  }, []);

  // Preload audio effects
  const preloadEffects = useCallback(async () => {
    const preloadPromises = Object.values(AUDIO_EFFECTS)
      .filter(effect => effect.preload)
      .map(effect => loadAudioBuffer(effect.url));
    
    await Promise.all(preloadPromises);
  }, [loadAudioBuffer]);

  // Play audio effect
  const playEffect = useCallback(async (effectId: keyof typeof AUDIO_EFFECTS) => {
    if (!config.enabled || !audioContextRef.current || !gainNodeRef.current) return;
    
    try {
      const effect = AUDIO_EFFECTS[effectId];
      const audioBuffer = await loadAudioBuffer(effect.url);
      
      if (!audioBuffer) return;
      
      // Stop any existing instance of this effect
      if (activeSourcesRef.current.has(effectId)) {
        try {
          activeSourcesRef.current.get(effectId)!.stop();
        } catch (e) {
          // Ignore errors when stopping
        }
      }
      
      // Create and configure source
      const source = audioContextRef.current.createBufferSource();
      const effectGain = audioContextRef.current.createGain();
      
      source.buffer = audioBuffer;
      effectGain.gain.value = effect.volume;
      
      source.connect(effectGain);
      effectGain.connect(gainNodeRef.current);
      
      // Store reference
      activeSourcesRef.current.set(effectId, source);
      
      // Clean up when done
      source.onended = () => {
        activeSourcesRef.current.delete(effectId);
        source.disconnect();
        effectGain.disconnect();
      };
      
      source.start();
    } catch (error) {
      console.error(`Failed to play audio effect ${effectId}:`, error);
    }
  }, [config.enabled, loadAudioBuffer]);

  // Play BGM
  const playBGM = useCallback(async (trackId?: string) => {
    if (!config.enabled || !audioContextRef.current || !bgmGainNodeRef.current) return;
    
    try {
      // Stop current BGM
      if (bgmSourceRef.current) {
        try {
          bgmSourceRef.current.stop();
        } catch (e) {
          // Ignore errors when stopping
        }
      }
      
      const track = trackId 
        ? BGM_TRACKS.find(t => t.id === trackId) || BGM_TRACKS[0]
        : BGM_TRACKS[0];
      
      const audioBuffer = await loadAudioBuffer(track.url);
      if (!audioBuffer) return;
      
      // Create and configure source
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.loop = true;
      
      source.connect(bgmGainNodeRef.current);
      source.start();
      
      bgmSourceRef.current = source;
    } catch (error) {
      console.error(`Failed to play BGM ${trackId}:`, error);
    }
  }, [config.enabled, loadAudioBuffer]);

  // Stop BGM
  const stopBGM = useCallback(() => {
    if (bgmSourceRef.current) {
      try {
        bgmSourceRef.current.stop();
        bgmSourceRef.current = null;
      } catch (error) {
        console.error("Failed to stop BGM:", error);
      }
    }
  }, []);

  // Update volume
  const updateVolume = useCallback((type: "effects" | "bgm", volume: number) => {
    const node = type === "effects" ? gainNodeRef.current : bgmGainNodeRef.current;
    if (node) {
      node.gain.setValueAtTime(volume, audioContextRef.current?.currentTime || 0);
    }
  }, []);

  // Toggle mute
  const toggleMute = useCallback(() => {
    const newEnabled = !config.enabled;
    setConfig({ enabled: newEnabled });
    
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.setValueAtTime(
        newEnabled ? config.effectsVolume : 0,
        audioContextRef.current?.currentTime || 0
      );
    }
    
    if (bgmGainNodeRef.current) {
      bgmGainNodeRef.current.gain.setValueAtTime(
        newEnabled ? config.bgmVolume : 0,
        audioContextRef.current?.currentTime || 0
      );
    }
    
    // Stop BGM when muting
    if (!newEnabled) {
      stopBGM();
    } else {
      playBGM();
    }
  }, [config.enabled, config.effectsVolume, config.bgmVolume, setConfig, stopBGM, playBGM]);

  // Initialize on mount
  useEffect(() => {
    initializeAudio();
    preloadEffects();
    
    // Start BGM if enabled
    if (config.enabled) {
      playBGM();
    }
    
    return () => {
      // Cleanup audio context
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [initializeAudio, preloadEffects, config.enabled, playBGM]);

  return {
    config,
    playEffect,
    playBGM,
    stopBGM,
    toggleMute,
    updateVolume,
    setConfig
  };
}

// Hook for playing hover sounds
export function useHoverSound(enabled = true) {
  const { playEffect } = useAudioSystem();
  
  const playHoverSound = useCallback(() => {
    if (enabled) {
      playEffect("hover");
    }
  }, [enabled, playEffect]);
  
  return { playHoverSound };
}

// Hook for playing click sounds
export function useClickSound(enabled = true) {
  const { playEffect } = useAudioSystem();
  
  const playClickSound = useCallback(() => {
    if (enabled) {
      playEffect("click");
    }
  }, [enabled, playEffect]);
  
  return { playClickSound };
}