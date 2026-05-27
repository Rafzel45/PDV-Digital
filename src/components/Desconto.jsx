export default function seletor({setDesconto}){
    return(
        <div>
            <select className="crack" onChange={(e)=> setDesconto(e.target.value)}>
                <option value="">Selecione o desconto...</option>
                <option value="20">Vip (20%) </option>
                <option value="30">Funcionário (30%) </option>
                <option value="15">Parceiro (15%) </option>
                <option value="5">Comum (5%) </option>
            </select>
        </div>
    )
}