import React, { createContext, useContext, useEffect, useState } from 'react';

export const FINISH_PRESETS = {
  solar: {
    id: 'solar',
    name: 'Solar Gold',
    spec: 'GOLD ANODIZED · COBALT RIM',
    kelvin: '3200K / 6800K',
    roughness: '0.24',
    tagline: 'Signature INNOTECH amber-gold facets balanced by a cool sapphire studio edge.',
    swatch: '#f5a600',
    primaryHex: 0xf5a600,
    secondaryHex: 0x1e7bff,
  },
  ember: {
    id: 'ember',
    name: 'Ember',
    spec: 'MOLTEN AMBER · WARM STUDIO',
    kelvin: '2400K / 3800K',
    roughness: '0.20',
    tagline: 'Deep volcanic orange glow inspired by hand-built liquid-cooled hardware.',
    swatch: '#ff5a1f',
    primaryHex: 0xff5a1f,
    secondaryHex: 0xffa040,
  },
  cobalt: {
    id: 'cobalt',
    name: 'Glacier',
    spec: 'ICE COBALT · CHROME RIM',
    kelvin: '8200K / 6500K',
    roughness: '0.18',
    tagline: 'Cryogenic electric blue illumination across brushed obsidian planes.',
    swatch: '#38a8ff',
    primaryHex: 0x38a8ff,
    secondaryHex: 0x8fd3ff,
  },
  mono: {
    id: 'mono',
    name: 'Mono',
    spec: 'TITANIUM WHITE · MATTE CARBON',
    kelvin: '5600K / 5600K',
    roughness: '0.32',
    tagline: 'Architectural monochrome studio lighting with zero chromatic distraction.',
    swatch: '#e9e4dc',
    primaryHex: 0xe9e4dc,
    secondaryHex: 0x8b909a,
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [finish, setFinish] = useState('solar');
  const [explodeOverride, setExplodeOverride] = useState(null);
  const [shaderEnergy, setShaderEnergy] = useState(0.75);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [stagePaused, setStagePaused] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [sceneReady, setSceneReady] = useState(false);
  const [shortlistedWings, setShortlistedWings] = useState([]);

  useEffect(() => {
    document.documentElement.dataset.theme = finish;
  }, [finish]);

  const toggleShortlistWing = (id) => {
    setShortlistedWings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        finish,
        setFinish,
        preset: FINISH_PRESETS[finish],
        explodeOverride,
        setExplodeOverride,
        shaderEnergy,
        setShaderEnergy,
        wireframeMode,
        setWireframeMode,
        stagePaused,
        setStagePaused,
        sceneReady,
        setSceneReady,
        shortlistedWings,
        setShortlistedWings,
        toggleShortlistWing,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
