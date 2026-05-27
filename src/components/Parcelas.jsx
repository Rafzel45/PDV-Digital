export default function TabelaParcelas({ total }) {

    const parcelas = [];

    for(let i = 1; i <= 6; i++){
        parcelas.push(
            <p className="quack" key={i}>
                {i}x de R$ {(total / i).toFixed(2)}
            </p>
        )
    }

    return(
        <div>
            <h2 id="papum">Parcelamento</h2>
            <div className="coluna">
                {parcelas}
            </div>
        </div>
    )
}