import React, { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface ConfigState {
  theme: 'light' | 'dark' | 'system';
  fontSize: 'small' | 'medium' | 'large';
  density: 'compact' | 'normal' | 'spacious';
  notifications: { email: boolean; push: boolean; sound: boolean; };
}

const initialConfig: ConfigState = {
  theme: 'system',
  fontSize: 'medium',
  density: 'normal',
  notifications: { email: true, push: true, sound: false }
};

const ConfigContext = createContext<{
  config: ConfigState;
  updateConfig: (updates: Partial<ConfigState>) => void;
  resetConfig: () => void;
} | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useLocalStorage<ConfigState>('zenflow-settings', initialConfig);

  useEffect(() => {
    const root = window.document.documentElement;
    const effectiveTheme = config.theme === 'system' 
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : config.theme;

    root.setAttribute('data-theme', effectiveTheme);
    root.setAttribute('data-size', config.fontSize);
    root.setAttribute('data-density', config.density);
  }, [config]);

  const updateConfig = (updates: Partial<ConfigState>) => setConfig(prev => ({ ...prev, ...updates }));
  const resetConfig = () => setConfig(initialConfig);

  return (
    <ConfigContext.Provider value={{ config, updateConfig, resetConfig }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) throw new Error('useConfig debe usarse dentro de ConfigProvider');
  return context;
};