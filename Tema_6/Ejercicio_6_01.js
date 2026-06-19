const readLine = require("readline-sync");
const num = readLine.question("Introduce un número: ");

if (num !== null && !isNaN(num)) {
    const esPar = num % 2 === 0;
    const esPositivo = num > 0;
    console.log("Tu numero " + num + "es " + (esPar ? "par" : "impar") + " y " + (esPositivo ? "positivo" : "negativo"));
} else {
     console.log("El valor es incorrecto.");
}
