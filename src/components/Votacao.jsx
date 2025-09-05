import { useState } from "react"
import "../styles/votacao.css"


export default function Votacao() {
    const [a, setA] = useState(0)
    const [b, setB] = useState(0)
    const [c, setC] = useState(0)

        return (
    <div className="voto-container">
    <button onClick={() => setA(a + 1)}>Bolsonaro</button>
    <p>{a}</p>

        <button onClick={() => setB(b + 1)}>Lula</button>
    <p>{b}</p>
        <button onClick={() => setC(c + 1)}>Dilma</button>
    <p>{c}</p>
    </div>
        )
}