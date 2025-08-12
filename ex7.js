// Exercício 7: Limpador de CPF
function limparCPF(cpf) {
    return cpf.replace(/\D/g, '');
}
console.log(limparCPF("123.456.789-10"));