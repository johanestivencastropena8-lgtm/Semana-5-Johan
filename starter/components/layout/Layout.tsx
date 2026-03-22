import React from 'react';

interface LayoutProps {
  sidebar?: React.ReactNode; // Slot para el panel de configuración
  children: React.ReactNode; // Contenido principal
}

export const Layout: React.FC<LayoutProps> = ({ sidebar, children }) => {
  return (
    <div className="layout-root">
      {/* Navegación Principal (ZenFlow Studio) */}
      <nav className="layout-nav">
        <h2>🧘 ZenFlow <span>Studio 5.0</span></h2>
      </nav>

      <div className="layout-body container">
        {/* Barra Lateral Opcional */}
        {sidebar && <aside className="layout-sidebar">{sidebar}</aside>}

        {/* Contenido Principal */}
        <main className="layout-main">
          {children}
        </main>
      </div>

      <footer className="layout-footer container">
        <p>© 2026 ZenFlow Studio - Sistema de Configuración de Interfaz</p>
      </footer>
    </div>
  );
};