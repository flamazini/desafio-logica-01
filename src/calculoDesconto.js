function calcularDesconto(Valor, Desconto){
    const desconto = Desconto / 100;
    const resultado = Valor * (1 - desconto);
return resultado
}
module.exports = {
    calcularDesconto
}