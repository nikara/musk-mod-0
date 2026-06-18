const readLine = require("readline-sync");

function esPalindromo(texto) {
    let textoLimpio = texto.replaceAll(" ", "").toLowerCase();
    let textoInvertido = textoLimpio.split("").reverse().join("");

    if (textoLimpio === textoInvertido) {
        console.log("Es un palindromo.");
    } else {
        console.log("No es un palindromo.");
        
    }
}

const texto = readLine.question("Introduce un texto: ");

if (texto == "") {
    console.log("El dato introducido no es valido.");
} else {
    esPalindromo(texto);
}