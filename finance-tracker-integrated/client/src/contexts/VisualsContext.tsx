import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';

export interface VisualsSettings {
  enabled: boolean;
  speed: number;
  warpIntensity: number;
  brightness: number;
  color1: string;
  color2: string;
  color3: string;
  innerLineCount: number;
  outerLineCount: number;
  colorCycleSpeed: number;
  rotation: number;
  edgeFadeWidth: number;
  mouseInfluence: number;
}

export interface VisualsContextType {
  mouse: { x: number; y: number };
  settings: VisualsSettings;
  updateSettings: (updates: Partial<VisualsSettings>) => void;
  resetSettings: () => void;
  registerOverride: (id: string, props: Partial<VisualsSettings>) => void;
  unregisterOverride: (id: string) => void;
  getMergedOverrides: () => Partial<VisualsSettings>;
}

const DEFAULT_SETTINGS: VisualsSettings = {
  enabled: true,
  speed: 0.3,
  warpIntensity: 1.0,
  brightness: 0.2,
  color1: '#ffffff',
  color2: '#00aaff',
  color3: '#ff66cc',
  innerLineCount: 32,
  outerLineCount: 36,
  colorCycleSpeed: 1.0,
  rotation: -45,
  edgeFadeWidth: 0.0,
  mouseInfluence: 2.0,
};

const STORAGE_KEY = 'finance-tracker-visuals-settings';

export const VisualsContext = createContext<VisualsContextType | undefined>(undefined);

export function VisualsProvider({ children }: { children: ReactNode }) {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });
  const [settings, setSettings] = useState<VisualsSettings>(DEFAULT_SETTINGS);
  const overridesRef = useRef<Record<string, Partial<VisualsSettings>>>({});

  // Load settings from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setSettings((prev) => ({ ...prev, ...parsed }));
      } catch (e) {
        console.warn('Failed to parse stored visuals settings:', e);
      }
    }
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }, [settings]);

  // Handle window mouse movement
  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setMouse({
        x: e.clientX / w,
        y: 1 - e.clientY / h,
      });
    }

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const updateSettings = (updates: Partial<VisualsSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  const registerOverride = (id: string, props: Partial<VisualsSettings>) => {
    overridesRef.current[id] = props;
  };

  const unregisterOverride = (id: string) => {
    delete overridesRef.current[id];
  };

  const getMergedOverrides = (): Partial<VisualsSettings> => {
    return Object.values(overridesRef.current).reduce(
      (acc, o) => ({ ...acc, ...o }),
      {}
    );
  };

  return (
    <VisualsContext.Provider
      value={{
        mouse,
        settings,
        updateSettings,
        resetSettings,
        registerOverride,
        unregisterOverride,
        getMergedOverrides,
      }}
    >
      {children}
    </VisualsContext.Provider>
  );
}

export function useVisuals() {
  const context = useContext(VisualsContext);
  if (!context) {
    throw new Error('useVisuals must be used within VisualsProvider');
  }
  return context;
}

export function useVisualsOverrides(id: string, overrides: Partial<VisualsSettings>) {
  const { registerOverride, unregisterOverride } = useVisuals();

  useEffect(() => {
    registerOverride(id, overrides);
    return () => unregisterOverride(id);
  }, [id, overrides, registerOverride, unregisterOverride]);
}
