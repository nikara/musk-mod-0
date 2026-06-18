const readLine = require("readline-sync");

function revisarRepetidos(numerosArray) {
    let suma = 0;
    let media = 0;

    for (let i = 0; i < numerosArray.length; i++) {
        suma += Number(numerosArray[i]);
    }

    media = Number(suma) / Number(numerosArray.length);
    console.log("La suma de sus numeros es: " + suma + " y la media es: " + media);

}

const stringNumeros = readLine.question("Introduce numeros separados por una coma (,): ");
let numerosArray = stringNumeros.split(",");

if (numerosArray.length == 0 || numerosArray.some(num => isNaN(num.trim()))) {

    console.log("La lista no puede estar vacía o los valores no son correctos");

} else {

    revisarRepetidos(numerosArray);
}