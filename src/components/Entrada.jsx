export default function Entrada({ preco, setPreco }) {
    return(
        <div>
            <input type="number" placeholder="Digite o valor" value={preco} className="crack"
            onChange={(e) => setPreco(Number(e.target.value))} />
        </div>
    )
}