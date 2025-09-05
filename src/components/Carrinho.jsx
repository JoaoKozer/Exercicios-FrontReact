import { useState } from "react";
import "../styles/carrinho.css"


let valorUnitario = 50

function Carrinho() {
  const [qtd, setQtd] = useState(1);

  const valorTotal = qtd * valorUnitario




  return (
    
    <div className="cart-container">
      <h3 className="titleCart">Compras</h3>
      <div className="btn-cart">
      <button  className="btn-cart" onClick={() => setQtd(qtd + 1)}>+</button>
      <button onClick={() => setQtd(Math.max(1, qtd - 1))}>-</button>
      </div>
      <div className="descri-cart">
      <p> Quantidade de Produtos: {qtd}</p>
      <p> Valor Total: R${valorTotal},00</p>
      </div>
      
      
    </div>
  );
}

export default Carrinho;
