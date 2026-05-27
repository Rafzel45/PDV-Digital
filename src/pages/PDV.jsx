import "../components/estilo/style.css";
import {useState} from "react";
import Entrada from "../components/Entrada";
import Seletor from "../components/Desconto";
import Botao from "../components/Botao";
import Resultado from "../components/Resultado";
import TabelaParcelas from "../components/Parcelas";

export default function PDV(){
    const [preco, setPreco] = useState("");
    const [desconto, setDesconto] = useState("");
    const [total, setTotal] = useState(null);
    const [descontoAplicado, setDescontoAplicado] = useState("");

    function calcular(){
        if (preco === ""){
            alert("Digite um preço válido!");
            return;
        }
        if (desconto === ""){
            alert("Aplique um desconto válido!");
            return;
        }

        let precoD = 0;

        switch(desconto){
            case "30":
                precoD = Number(preco) * 0.30;
                break;
            case "20":
                precoD = Number(preco) * 0.20;
                break;
            case "15": 
                precoD = Number(preco) * 0.15;
                break;
            case "5":
                precoD = Number(preco) * 0.05;
                break;
        }

        setTotal(Number(preco) - precoD);
        setDescontoAplicado(desconto);
    }

    return(
        <div id="monkey">
            <h1 className="oo">PDV</h1>
            <Entrada preco={preco} setPreco={setPreco} />
            <Seletor desconto={desconto} setDesconto={setDesconto} />
            <Botao calcular={calcular} />
            <Resultado total={total} desconto={descontoAplicado} />
            <TabelaParcelas total={total}/>
        </div>
    )
}
 

