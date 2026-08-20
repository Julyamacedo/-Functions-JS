function verificarResultado(nota) {
    if (nota >= 7) {
        return "Aprovado";
    } else {
        return "Reprovado";
    }
}

let resultado = verificarResultado(8);

console.log(resultado);