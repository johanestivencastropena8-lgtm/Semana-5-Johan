/// <reference types="vite/client" />
import React from 'react';
import ReactDOM from 'react-dom/client';
// Importamos el componente raíz App
import App from './App';
// Importamos los estilos globales que contienen las variables de tema, tamaño y densidad
import './App.css';

/**
 * Punto de entrada de la aplicación.
 * Selecciona el elemento 'root' definido en tu index.html.
 */
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error("No se pudo encontrar el elemento con id 'root'. Asegúrate de que existe en tu index.html.");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);