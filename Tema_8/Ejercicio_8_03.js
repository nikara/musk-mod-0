const readline = require("readline-sync");

function buscarCharRepetido(frase) {
    let mapa = new Map();

    for (let char of frase.toLowerCase()) {
        mapa.set(char, (mapa.get(char) || 0) + 1);
    }

    return mapa;
}

let frase = readline.question("Introduce un texto: ");

if (frase == "") {
    console.log("Dato invalido");
} else {
    console.log(buscarCharRepetido(frase));
}