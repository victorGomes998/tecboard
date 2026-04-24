import './lista-suspensa-form.estilos.css'

export function ListSuspensa(props){

    return (
        <select className="lista-suspensa-form" {...props}>
            <option value=""></option>
            <option value="tema1">Tema 1</option>
            <option value="tema2">Tema 2</option>
            <option value="tema3">Tema 3</option>
            <option value="tema4">Tema 4</option>
        </select>
    )
}