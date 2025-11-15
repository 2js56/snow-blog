"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useAudioSystem } from "@/hooks/useAudioSystem";
import { audioStore } from "@/stores/audioStore";

interface AudioContextValue {
  playEffect: (effectId: keyof typeof import("@/hooks/useAudioSystem").AUDIO_EFFECTS) => void;
  playBGM: (trackId?: string) => void;
  stopBGM: () => void;
  toggleMute: () => void;
  updateVolume: (type: "effects" | "bgm", volume: number) => void;
  isEnabled: boolean;
  effectsVolume: number;
  bgmVolume: number;
}

const AudioContext = createContext<AudioContextValue | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const { config, playEffect, playBGM, stopBGM, toggleMute, updateVolume } = useAudioSystem();
  
  const value: AudioContextValue = {
    playEffect,
    playBGM,
    stopBGM,
    toggleMute,
    updateVolume,
    isEnabled: config.enabled,
    effectsVolume: config.effectsVolume,
    bgmVolume: config.bgmVolume,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
}