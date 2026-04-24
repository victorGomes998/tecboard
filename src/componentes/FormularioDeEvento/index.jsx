import './formulario-de-evento.estilos.css'
import { CampoDeFormulario } from '../CampoDeFormulario'
import { TituloFormulario } from '../TituloFormulario'
import { Label } from '../Label'
import { CampoDeEntrada } from '../CampoDeEntrada'
import { ListSuspensa } from '../ListaSuspensa'
import { BotaoSalvar } from '../BotaoSalvar'

export function FormularioDeEvento() {

  return (
    <form className="form-evento">
      <TituloFormulario>
        Preencha para criar um evento:
      </TituloFormulario>
      
      <div className="campos">
        <CampoDeFormulario>
          <Label htmlFor="nomeEvento">
            Qual o nome do evento?
          </Label>
          <CampoDeEntrada
            placeholder="Summer dev hits"
            type="text"
            id="nomeEvento" />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="dataEvento">
            Data do evento
          </Label>
          <CampoDeEntrada
            type="date"
            id="dataEventoento" />
        </CampoDeFormulario>

        <CampoDeFormulario>
          <Label htmlFor="dataEvento">
            Tema do Evento
          </Label>
          <ListSuspensa
            placeholder="Escolha uma opcao"
            id="temaEvento" />
        </CampoDeFormulario>
        </div>

        <div className="acoes">
          <BotaoSalvar>
            Criar evento
          </BotaoSalvar>
        </div>
    </form>
  )
}