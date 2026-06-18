const readLine = require("readline-sync");

function matrizIndices(tamMatriz) {
    let matriz = [];

    for (let i = 0; i < tamMatriz; i++) {
        let fila = [];

        for (let j = 0; j < tamMatriz; j++) {
            fila.push(i * j);
        }

        matriz.push(fila);
    }

     for (let i = 0; i < matriz.length; i++) {
        console.log("[" + matriz[i].join(", ") + "]");
    }
}

const tamMatriz = readLine.question("Introduce el tamaño: ");

if (isNaN(tamMatriz)) {
   console.log("El dato introducido no es válido.");
} else {
    matrizIndices(tamMatriz);
}