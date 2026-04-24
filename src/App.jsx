import './App.css'

function FormularioDeEvento() {

  return (
    <form className="form-evento">
      <h2>Preencha para criar um evento</h2>
      <fieldset>
        <label htmlFor="nome">
          Qual o nome do evento?
        </label>
        <input type="text" id="nomeEvento"></input>
        <label htmlFor="nome">
          Qual o nome do evento?
        </label>
        <input type="text" id="nomeEvento"></input>
        <label htmlFor="nome">
          Qual o nome do evento?
        </label>
        <input type="text" id="nomeEvento"></input>
      </fieldset>
    </form>
  )
}

function App() {
  return (
    <main>
      <header>
        <img src="./src/assets/logo.png"></img>
      </header>
      <section>
        <img src="./src/assets/banner.png"></img>
      </section>
      <FormularioDeEvento />
    </main>
  )
}

export default App
