const readline = require("readline-sync");

function sonAnagramas(palabra1, palabra2) {

    let mapa = new Map();

    for (let letra of palabra1) {
        mapa.set(letra, (mapa.get(letra) || 0) + 1);
    }

    for (let letra of palabra2) {
        if (!mapa.has(letra)) return false;
        mapa.set(letra, mapa.get(letra) - 1);
        if (mapa.get(letra) === 0) mapa.delete(letra);
    }

    return mapa.size === 0;
}

let palabra1 = readline.question("Palabra 1: ");
let palabra2 = readline.question("Palabra 2: ");

if (palabra1 == "" || palabra2 == "") {
    console.log("Dato invalido");
} else {
    console.log(sonAnagramas(palabra1, palabra2) ? "Son anagramas" : "No son anagramas");
}