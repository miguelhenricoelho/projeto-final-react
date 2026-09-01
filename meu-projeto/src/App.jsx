import { Button } from 'primereact/button'
import { Card } from 'primereact/card'

function App() {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      backgroundColor: '#f4f6f9',
      fontFamily: 'sans-serif'
    }}>
      <Card title="PrimeReact Instalado!" style={{ width: '360px', textAlign: 'center' }}>
        <p style={{ marginBottom: '20px', color: '#666' }}>
          Sua estrutura e a biblioteca estão configuradas corretamente.
        </p>
        <Button label="Funciona!" icon="pi pi-check" className="p-button-success" />
      </Card>
    </div>
  )
}

export default App;
