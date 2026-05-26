import { useState, useEffect } from 'react'
import Botonera from './components/Botonera'
import Pantalla from './components/Pantalla'
import './index.css'

function App() {
  const [segundos, setSegundos] = useState(0);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    let intervalo = null;
    if (activo) {
      intervalo = setInterval(() => {
        setSegundos((prevSegundos) => prevSegundos + 1);
      }, 1000);
    } else {
      clearInterval(intervalo);
    }
    return () => clearInterval(intervalo);
  }, [activo]);
  return (
    <>
      <div className='tarjeta-cronometro'>
        <Pantalla segundos={segundos} />
        <hr />
        <br />
        <Botonera setActivo={setActivo} setSegundos={setSegundos} />
      </div>
    </>
  )
}
export default App;
