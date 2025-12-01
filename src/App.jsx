import { useState } from 'react'
import './App.css'
import ListaElementos from './components/ListaElemento'
import ListaElementosBorrar from './components/ListaElementosBorrar';
import ListaElementosBorrarAgregar from './components/ListaElementosBorrarAgregar';

function App() {
  const [temaOscuro, setTemaOscuro] = useState(true)
  const cambiarEstado = ()=>{
    setTemaOscuro(!temaOscuro);
  };

  return (
    <div className={temaOscuro ? "temaOscuro" : "temaClaro"}>
      <h1>Cambio de Tema</h1>
      <p>Como son todos del otro lado</p>
      <button onClick={cambiarEstado}>Cambiar a tema {temaOscuro ? "claro" : "oscuro"}</button>
      <ListaElementos/>
      <ListaElementosBorrar/>
      <ListaElementosBorrarAgregar/>
    </div>

  )
}

export default App;
