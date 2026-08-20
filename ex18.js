function criarDescricao(produto, categoria) {
    return "O produto " + produto + " pertence à categoria " + categoria + ".";
}

let descricao = criarDescricao("Notebook", "Eletrônicos");

console.log(descricao);