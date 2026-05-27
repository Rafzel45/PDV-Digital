export default function Resultado({ total, desconto }) {
    if (total === null) return null;

    let mensagem = "";

    if (desconto === "30") {
        mensagem = `Desconto de funcionário aplicado! Valor final: R$ ${total.toFixed(2)}. Ótimo desconto!`;
    } else if (desconto === "20") {
        mensagem = `Desconto de parceiro aplicado! Valor final: R$ ${total.toFixed(2)}. Bom desconto!`;
    } else if (desconto === "15") {
        mensagem = `Desconto parceiro 15% aplicado! Valor final: R$ ${total.toFixed(2)}.`;
    } else if (desconto === "5") {
        mensagem = `Desconto especial aplicado! Valor final: R$ ${total.toFixed(2)}.`;
    }

    return (
        <div>
            <p className="crack">{mensagem}</p>
        </div>
    )
}