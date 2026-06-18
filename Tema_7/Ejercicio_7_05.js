const readLine = require("readline-sync");

function revisarRepetidos(arrayElementos) {
    let repetidos = [];
    let vistos = [];

    for (let i = 0; i < arrayElementos.length; i++) {
        let elemento = arrayElementos[i].trim().toLowerCase();

        if (vistos.includes(elemento)) {
            if (!repetidos.includes(elemento)) {
                repetidos.push(elemento);
            }
        } else {
            vistos.push(elemento);
        }
    }

    if (repetidos.length === 0) {

        console.log("Todos los elementos son únicos");

    } else {

        console.log("Los elementos repetidos son " + repetidos.join(", "));

    }
}

const listaElementos = readLine.question("Introduce una lista de elementos separados por una coma (,): ");
let arrayElementos = listaElementos.split(",");

if (listaElementos.length == 0) {

    console.log("La lista no puede estar vacía");

} else {

    revisarRepetidos(arrayElementos);
}