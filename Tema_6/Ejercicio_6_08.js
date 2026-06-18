const readLine = require("readline-sync");

const ancho = readLine.question("Introduce el ancho del rectángulo: ");
const largo = readLine.question("Introduce el largo del rectángulo: ");

if ((isNaN(ancho) || ancho <= 0) || (isNaN(largo) || largo <= 0)) {
    console.log("Alguno de los valores introducidos no es valido.");
} else {

    for (let i = 1; i <= ancho; i++) {
        if (i == 1 || i == ancho) {
            let asteriscos = "*".repeat(largo);
            console.log(asteriscos);
        } else {
            let asteriscos = "*" + " ".repeat(largo - 2)+ "*";
            console.log(asteriscos);
        }
    }

}