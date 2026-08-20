function verificarTemperatura(temperatura) {
    if (temperatura > 30) {
        return "Quente";
    } else if (temperatura < 18) {
        return "Frio";
    } else {
        return "Agradável";
    }
}

let resultado = verificarTemperatura(25);

console.log(resultado);