import { ConfigProvider } from './contexts/ConfigContext';
import { Layout } from './components/Layout/Layout';
import { Card } from './components/Card/Card';
import { Form } from './components/Form/Form';
import { SettingsPanel } from './components/SettingsPanel/settingsPanel';
import "./App.css";

/**
 * Qué: Contenido principal de la aplicación.
 * Por qué: Separamos AppContent para poder usar el hook useConfig si fuera necesario,
 * ya que debe estar dentro del ConfigProvider.
 */
function AppContent() {
  const handleFormSubmit = (values: any) => {
    console.log('Datos del practicante recibidos:', values);
    alert('¡Preferencias de sesión guardadas!');
  };

  return (
    <Layout 
      sidebar={
        <Card>
          <Card.Header>
            <Card.Title>Ajustes de Interfaz</Card.Title>
          </Card.Header>
          <Card.Body>
            <SettingsPanel />
          </Card.Body>
        </Card>
      }
    >
      <div className="content-grid">
        {/* Tarjeta de Contenido del Dominio (Yoga) */}
        <Card>
          <Card.Header>
            <Card.Title>Próxima Sesión: Hatha Yoga</Card.Title>
          </Card.Header>
          <Card.Body>
            <p>
              Esta tarjeta adapta su <strong>relleno (padding)</strong> y 
              <strong> tamaño de letra</strong> según la configuración del panel lateral.
            </p>
            <div className="session-info">
              <span>🧘 Instructor: Elena Sánchez</span>
              <span>⏰ Duración: 45 min</span>
            </div>
          </Card.Body>
          <Card.Footer>
            <button className="btn-primary">Iniciar Práctica</button>
          </Card.Footer>
        </Card>

        {/* Tarjeta con el Compound Component Form */}
        <Card>
          <Card.Header>
            <Card.Title>Registro de Usuario</Card.Title>
          </Card.Header>
          <Card.Body>
            <Form onSubmit={handleFormSubmit}>
              <div className="form-field">
                <Form.Label>Nombre de Usuario</Form.Label>
                <Form.Input type="text" name="username" placeholder="Tu nombre zen" />
              </div>
              
              <div className="form-field">
                <Form.Label>Correo Electrónico</Form.Label>
                <Form.Input type="email" name="email" placeholder="namaste@yoga.com" />
              </div>

              <Form.Actions>
                <Form.Submit>Actualizar Perfil</Form.Submit>
              </Form.Actions>
            </Form>
          </Card.Body>
        </Card>
      </div>
    </Layout>
  );
}

/**
 * Componente Raíz que envuelve todo con el Contexto Global
 */
export default function App() {
  return (
    <ConfigProvider>
      <AppContent />
    </ConfigProvider>
  );
}