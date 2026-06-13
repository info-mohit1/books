'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const CoreVisualAtmosphereRegistry = createContext({ 
  theme: 'light', 
  triggerThemeSwitch: () => {} 
});

/**
 * Accesses the operational context of the active theme environment.
 * @returns {Object} Target state matrices containing theme string and interactive switcher trigger.
 */
export function useTheme() {
  return useContext(CoreVisualAtmosphereRegistry);
}

export default function ThemeProvider({ children }) {
  const [currentDisplayMode, setCurrentDisplayMode] = useState('light');
  const [isHydrationLayerMounted, setIsHydrationLayerMounted] = useState(false);

  useEffect(() => {
    try {
      const capturedUserThemeToken = localStorage.getItem('studynook-theme');
      
      const prioritizedThemeOutput = capturedUserThemeToken || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      
      setCurrentDisplayMode(prioritizedThemeOutput);
      
      document.documentElement.classList.toggle('dark', prioritizedThemeOutput === 'dark');
    } catch (environmentalFault) {
      console.warn('Local interface storage sector was unreachable:', environmentalFault);
    } finally {
      setIsHydrationLayerMounted(true);
    }
  }, []);

  const invokeAtmosphereShiftSequence = () => {
    const alternativeDisplayOption = currentDisplayMode === 'light' ? 'dark' : 'light';
    
    setCurrentDisplayMode(alternativeDisplayOption);
    localStorage.setItem('studynook-theme', alternativeDisplayOption);
    document.documentElement.classList.toggle('dark', alternativeDisplayOption === 'dark');
  };

  if (!isHydrationLayerMounted) {
    return <>{children}</>;
  }

  return (
    <CoreVisualAtmosphereRegistry.Provider 
      value={{ 
        theme: currentDisplayMode, 
        triggerThemeSwitch: invokeAtmosphereShiftSequence 
      }}
    >
      {children}
    </CoreVisualAtmosphereRegistry.Provider>
  );
}