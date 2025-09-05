import { useState } from "react"
import "../styles/controleNotas.css"


function ControleNotas() {

    const [nome, setNome] = useState("")
    const [nota, setNota] = useState("")

    return(
        <>
        <form className="form-container">
        <div>
        <input onChange={(e) => setNome(e.target.value)} placeholder="Digite seu nome"/>
        <p>{nome}</p>
        </div>

        <div>
        <input type="Number" onChange={(e) => setNota(e.target.value)} placeholder="Digite sua nota"/>
        <p>{nota}</p>
        </div>
        </form>
        </>
    )
        
}
export default ControleNotas