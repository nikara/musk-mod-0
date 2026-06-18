const readLine = require("readline-sync");

function crearMatriz(tamMatriz) {

    let matriz = [];
    let contador = 1;

    for (let i = 0; i < tamMatriz; i++) {

        let fila = [];

        for (let j = 0; j < tamMatriz; j++) {
            fila.push(contador);
            contador++;
        }

        matriz.push(fila);
    }

    for (let i = 0; i < matriz.length; i++) {
        console.log("[" + matriz[i].join(", ") + "]");
    }
}

const tamMatriz = readLine.question("Introduce el tamaño de la matriz: ");

if (isNaN(tamMatriz)) {

    console.log("El dato introducido no es válido.");

} else {

    crearMatriz(tamMatriz);
    
}