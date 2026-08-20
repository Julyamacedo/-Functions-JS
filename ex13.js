function verificarMultiplo(numero) {
    if (numero % 5 == 0) {
        return "É múltiplo de 5";
    } else {
        return "Não é múltiplo de 5";
    }
}

let resultado = verificarMultiplo(20);

console.log(resultado);