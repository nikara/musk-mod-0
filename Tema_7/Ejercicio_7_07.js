const readLine = require("readline-sync");

function crearMatrizTexto(texto) {
    let palabras = texto.split(" ");
    let matriz = [];
    let fila = [];
    const maximo = 5;

    for (let i = 0; i < palabras.length; i++) {
        fila.push(palabras[i]);

        if (fila.length === maximo) {
            matriz.push(fila);
            fila = [];
        }
    }

    if (fila.length > 0) {
        matriz.push(fila);
    }

    for (let i = 0; i < matriz.length; i++) {
        console.log("[" + matriz[i].join(", ") + "]");
    }
}

const texto = readLine.question("Introduce un texto: ");

if (texto == "") {
    console.log("El dato introducido no es valido.");
} else {
    crearMatrizTexto(texto);
}