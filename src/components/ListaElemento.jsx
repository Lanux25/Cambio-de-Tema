import { useState } from "react";

function ListaElementos(){
    const [elementos] = useState ([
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

    const elementosFiltrados = elementos.filter(elem => {return elem.nombre.toLowerCase().includes(filtro.toLowerCase())});

    return(
        <div>
            <h2>Lista de Elementos</h2>
            <input type="text" name="texto" id="texto" onChange={(e) => setFiltro(e.target.value)} value={filtro}/>

            {/*Lista de Elementos*/}
            <ul>
                {elementosFiltrados.map(elemento=>(<li key ={elemento.id}>{elemento.nombre}</li>))}
            </ul>
        </div>
    )
}

export default ListaElementos;