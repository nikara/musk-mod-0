const readline = require("readline-sync");

function invertirPalabra(palabra) {
    let pila = [];

    for (let letra of palabra) {
        pila.push(letra);
    }

    let invertida = "";

    while (pila.length > 0) {
        invertida += pila.pop();
    }

    return invertida;
}

let palabra = readline.question("Introduce una palabra: ");

if (palabra == "") {
    console.log("Dato invalido");
} else {
    console.log("Invertida:", invertirPalabra(palabra));
}