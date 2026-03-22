import React from 'react';
import { useConfig } from '../../contexts/ConfigContext';

/**
 * Qué: Panel de control de configuración.
 * Por qué: Permite al usuario modificar el estado global del ConfigContext.
 */
export const SettingsPanel = () => {
  const { config, updateConfig, resetConfig } = useConfig();

  return (
    <div className="settings-controls">
      {/* 1. SECCIÓN DE TEMA */}
      <section className="settings-section">
        <label className="settings-label">Tema Visual</label>
        <div className="button-group">
          {(['light', 'dark', 'system'] as const).map((t) => (
            <button
              key={t}
              className={`settings-btn ${config.theme === t ? 'active' : ''}`}
              onClick={() => updateConfig({ theme: t })}
            >
              {t === 'light' ? '☀️' : t === 'dark' ? '🌙' : '💻'}
              <span>{t.charAt(0).toUpperCase() + t.slice(1)}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 2. SECCIÓN DE TIPOGRAFÍA */}
      <section className="settings-section">
        <label className="settings-label">Tamaño de Texto</label>
        <select 
          className="settings-select"
          value={config.fontSize} 
          onChange={(e) => updateConfig({ fontSize: e.target.value as any })}
        >
          <option value="small">Pequeño</option>
          <option value="medium">Mediano</option>
          <option value="large">Grande</option>
        </select>
      </section>

      {/* 3. SECCIÓN DE DENSIDAD */}
      <section className="settings-section">
        <label className="settings-label">Densidad de Contenido</label>
        <div className="button-group">
          {(['compact', 'normal', 'spacious'] as const).map((d) => (
            <button
              key={d}
              className={`settings-btn ${config.density === d ? 'active' : ''}`}
              onClick={() => updateConfig({ density: d })}
            >
              {d === 'compact' ? '◼' : d === 'normal' ? '▤' : '▥'}
              <span>{d.charAt(0).toUpperCase() + d.slice(1)}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. SECCIÓN DE NOTIFICACIONES */}
      <section className="settings-section">
        <label className="settings-label">Notificaciones</label>
        <div className="toggle-list">
          <label className="toggle-item">
            <input 
              type="checkbox" 
              checked={config.notifications.email} 
              onChange={(e) => updateConfig({ 
                notifications: { ...config.notifications, email: e.target.checked } 
              })}
            />
            Email
          </label>
          <label className="toggle-item">
            <input 
              type="checkbox" 
              checked={config.notifications.push} 
              onChange={(e) => updateConfig({ 
                notifications: { ...config.notifications, push: e.target.checked } 
              })}
            />
            Push
          </label>
        </div>
      </section>

      <button className="btn-reset" onClick={resetConfig}>
        Restablecer por Defecto
      </button>
    </div>
  );
};