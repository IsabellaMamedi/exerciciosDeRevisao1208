// Exercício 9: Criador de Slug
function criarSlug(titulo) {
    return titulo.trim().toLowerCase().replaceAll(' ', '-');
}
console.log(criarSlug("  JavaScript Funções de String  "));