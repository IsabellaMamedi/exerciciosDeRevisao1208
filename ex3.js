// Exercício 3: Verificador de Fim de Semana
function ehFimDeSemana(data) {
    const diaSemana = new Date(data).getDay();
    return diaSemana === 0 || diaSemana === 6;
}
console.log(ehFimDeSemana('2025-08-12'));