const readLine = require("readline-sync");

let input;

do {
    input = readLine.question("Introduce numero entre el 1 y el 10: ");

    if (isNaN(input)) {
        console.log("El valor introducido no es un numero");
    } else if (input < 1 || input > 10) {
        console.log("El valor introducido no esta dentro del parámetro (1-10)");
    }

} while (isNaN(input) || input < 1 || input > 10);

console.log("Número válido: "  + input);