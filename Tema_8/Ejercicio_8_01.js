const readline = require("readline-sync");

function palabrasRepetidas(frase) {
    let palabras = frase.toLowerCase().split(" ");
    let mapa = new Map();
    let repetidas = [];

    for (let palabra of palabras) {
        if (mapa.has(palabra)) {
            let contador = (mapa.get(palabra) || 0) + 1;
            mapa.set(palabra, contador);

            if (contador === 2) {
                repetidas.push(palabra);
            }
        } else {
            mapa.set(palabra, 1);
        }
    }

    console.log("Se repiten:", repetidas); 
}

let frase = readline.question("Introduce un texto: ");

if (frase == ""){
    console.log("Dato invalido"); 
} else {
    palabrasRepetidas(frase);
}
