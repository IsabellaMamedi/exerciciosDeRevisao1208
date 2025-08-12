// Exercício 4: Sorteador de Número
function sortearNumero(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(sortearNumero(1, 100));