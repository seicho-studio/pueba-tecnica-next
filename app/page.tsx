import './App.css'

const HomePage = () => {
  return (
    <div className='App'>
      <header className='App-header'>
        <h1>Prueba Técnica - Seicho</h1>
        <p>
          Bienvenido a la prueba técnica de desarrollo frontend
        </p>
        <div className='features'>
          <div className='feature-card'>
            <h3>React + TypeScript</h3>
            <p>Desarrollo moderno con las mejores prácticas</p>
          </div>
          <div className='feature-card'>
            <h3>Next.js</h3>
            <p>Framework de React para aplicaciones web modernas</p>
          </div>
          <div className='feature-card'>
            <h3>Responsive Design</h3>
            <p>Interfaz adaptable a todos los dispositivos</p>
          </div>
        </div>
        <div className='instructions'>
          <h2>Instrucciones para Desarrolladores</h2>
          <ul>
            <li>Mantén el código limpio y bien explicado</li>
            <li>Usa TypeScript correctamente</li>
            <li>Implementa responsive design</li>
            <li>Explica cualquier uso de IA</li>
            <li>Se espera el uso de buenas prácticas</li>
          </ul>
        </div>
      </header>
    </div>
  )
}

export default HomePage
