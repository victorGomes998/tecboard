import './botao-salvar.estilos.css'

export function BotaoSalvar({ children }){

    return (
        <button className="botao-salvar-form">
            {children}
        </button>
    )
}