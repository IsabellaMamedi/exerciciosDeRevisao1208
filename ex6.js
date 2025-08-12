// Exercício 6: Calculadora de IMC
function calcularIMC(peso, altura) {
    const imc = peso / (altura * altura);
    return imc.toFixed(1);
}
console.log(calcularIMC(70, 1.75));
 