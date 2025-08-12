// Exercício 8: Extrator de Domínio de E-mail
function extrairDominio(email) {
    return email.split('@')[1];
}
console.log(extrairDominio("aluno.sobrenome@email.com"));
 