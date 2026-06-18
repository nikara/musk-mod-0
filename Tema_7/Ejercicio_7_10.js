const readLine = require("readline-sync");

function matrizTraspuesta(matriz) {
    let matrizReversa = [];

    for (let i = 0; i < matriz[0].length; i++) {
        let fila = [];

        for (let j = 0; j < matriz.length; j++) {
            fila.push(matriz[j][i]);
        }

        matrizReversa.push(fila);
    }

    for (let i = 0; i < matrizReversa.length; i++) {
        console.log("[" + matrizReversa[i].join(", ") + "]");
    }
}

let matriz = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8]
];

console.log("Matriz de entrada:");
console.log(matriz);

matrizTraspuesta(matriz);

