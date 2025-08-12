// Exercício 5: Calculadora de Desconto
function calcularPrecoComDesconto(preco, porcentagem) {
    const desconto = preco - (preco * (porcentagem / 100));
    return desconto.toFixed(2);
}
console.log(calcularPrecoComDesconto(80.00, 15));