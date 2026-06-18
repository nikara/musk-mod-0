const readLine = require("readline-sync");

const palabra = readLine.question("Introduce una palabra o frase: ");

if (palabra === "") {
    console.log("No has introducido nada.");
} else {
    let numVocales = 0;
    const vocales = ["a", "e", "i", "o", "u"];

    for (let i = 0; i < palabra.length; i++) {
        if (vocales.includes(palabra[i].toLowerCase())) {
            numVocales++;
        }
    }

    console.log("Tu palabra/frase " + palabra + " tiene " + numVocales + " vocales");
}