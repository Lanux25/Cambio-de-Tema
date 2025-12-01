import { useState } from "react";

function ListaElementosBorrar(){
    const [elementos, setElementos] = useState ([
            {id: 1, nombre: "Juan"},
            {id: 2, nombre: "Pedro"},
            {id: 3, nombre: "Pablo"},
            {id: 4, nombre: "Camelia"},
            {id: 5, nombre: "Rosa"},
            {id: 6, nombre: "Regina"},
            {id: 7, nombre: "Carolina"},
            {id: 8, nombre: "Julian"},
            {id: 9, nombre: "Julion"},
            {id: 10, nombre: "Alex"},
    ]);
    
    const [filtro, setFiltro]=useState("");
    console.log(filtro);
    //Expresion de Funcion
    const elementosFiltrados = elementos.filter(elem => {return elem.nombre.toLowerCase().includes(filtro.toLowerCase())});

    //Funcion para eleminar elemento
    const eliminarElemento = (id)=>{
        const nuevosElementos = elementos.filter(elementos => elementos.id !== id);
        setElementos(nuevosElementos);
    };

    return (
         <div>
            <h2>Lista de Elementos</h2>
            <input type="text" name="texto" id="texto" onChange={(e) => setFiltro(e.target.value)} value={filtro}/>

            {/*Lista de Elementos*/}
            <ul>
                {elementosFiltrados.map(elemento=>(<li key ={elemento.id}>{elemento.nombre}
                <button
                    style={{padding: "3px", margin: "5px", background: "#dd4b4b"}}
                    onClick = {()=> eliminarElemento(elemento.id)}
                    title = "Eliminar">&#10008;
                </button></li>))}
            </ul>
        </div>
    )
}
export default ListaElementosBorrar;