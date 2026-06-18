const readLine = require("readline-sync");
const input = readLine.question("Introduce un número: ");

if (isNaN(input)) {
    console.log("No has introducido un número");
} else {
   const esPar = input % 2 === 0;
   const esPositivo = input > 0;
  console.log("Has escrito el numero " + input + ". Es un número " + (esPar ? "par" : "impar") + " y " + (esPositivo ? "positivo" : "negativo"));
}
