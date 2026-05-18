import { useState } from 'react'
import './index.css';
import { personajes } from './Data/personajes';
import Tarjetas from './components/Tarjetas.jsx';

function App() {
  const [selecionado, setSelecionado] = useState(null);

  return (

    <div className='container'>
      <h1>Selector de Personajes</h1>
      <div className='menu-seleccion'>{personajes.map((p) => (<button Key={p.id}
        onClick={() => setSelecionado(p)}>
        {p.nombre}
      </button>
      ))}

      </div>
      <Tarjetas personaje={selecionado} />
    </div>
  );
}
export default App;
