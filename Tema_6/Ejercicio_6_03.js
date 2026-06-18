const readLine = require("readline-sync");

const num = readLine.question("Introduce un número: ");

if (isNaN(num)) {
    console.log("El valor introducido no es un número.");
} else {

    let resultado = 1;
    for (let i = 1; i <= num; i++) {
        resultado *= i;
    }

    console.log("El factorial de " + num + " es: " + resultado);
}