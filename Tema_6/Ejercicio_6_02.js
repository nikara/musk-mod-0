const readLine = require("readline-sync");

const num1 = readLine.question("Introduce un número: ");

const num2 = readLine.question("Introduce un segundo número: ");

const num3 = readLine.question("Introduce un tercer número: ");

if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    console.log("Uno o más de los valores introducidos no son números.");
} else {

    let numeros = [num1, num2, num3];
    let numerosPares = 0;

    for (let i = 0; i < numeros.length; i++) {
        if (numeros[i] % 2 === 0) {
            numerosPares++;
        }
    }
    console.log(numerosPares === 0 ? "Los tres números son impares." : "Hay " + numerosPares + " número(s) par(es).");

}