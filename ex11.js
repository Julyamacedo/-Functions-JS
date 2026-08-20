function verificarAcesso(idade) {
    if (idade >= 16) {
        return "Acesso permitido";
    } else {
        return "Acesso negado";
    }
}

let resultado = verificarAcesso(18);

console.log(resultado);