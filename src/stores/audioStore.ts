import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AudioConfig {
  enabled: boolean;
  masterVolume: number;
  effectsVolume: number;
  bgmVolume: number;
  currentTrack?: string;
  reducedMotion: boolean;
}

interface AudioStore {
  config: AudioConfig;
  setConfig: (config: Partial<AudioConfig>) => void;
  toggleMute: () => void;
  updateVolume: (type: "master" | "effects" | "bgm", volume: number) => void;
}

export const audioStore = create<AudioStore>()(
  persist(
    (set, get) => ({
      config: {
        enabled: true,
        masterVolume: 0.8,
        effectsVolume: 0.3,
        bgmVolume: 0.2,
        currentTrack: "frozen-terminal",
        reducedMotion: false
      },
      
      setConfig: (newConfig) => {
        const currentConfig = get().config;
        set({ 
          config: { ...currentConfig, ...newConfig }
        });
      },
      
      toggleMute: () => {
        const currentConfig = get().config;
        set({ 
          config: { ...currentConfig, enabled: !currentConfig.enabled }
        });
      },
      
      updateVolume: (type, volume) => {
        const currentConfig = get().config;
        const clampedVolume = Math.max(0, Math.min(1, volume));
        
        set({ 
          config: { 
            ...currentConfig, 
            [`${type}Volume`]: clampedVolume 
          }
        });
      }
    }),
    {
      name: "snow-blog-audio",
      version: 1
    }
  )
);