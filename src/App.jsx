
import './App.css'
import ControleNotas from './components/ControleNotas'
import Like from './components/Likes'
import Votacao from './components/Votacao'
import Carrinho from './components/Carrinho'
import Conversor from './components/ConversorTemperatura'
import Progresso from "./components/Progresso"


function App() {


  return (
    <>
        <Like/>
        <ControleNotas/>
        <Votacao/>
        <Carrinho/>
        <Conversor/>
        <Progresso/>
    </>
  )
}

export default App
