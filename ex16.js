function calcularAcrescimo(preco, percentual) {
    let acrescimo = preco * percentual / 100;
    return preco + acrescimo;
}

let resultado = calcularAcrescimo(100, 20);

console.log(resultado);