const readLine = require("readline-sync");

const altura = readLine.question("Introduce la altura del triángulo: ");

if (isNaN(altura) || altura <= 0) {
    console.log("El valor introducido no es un número o no es valido.");
} else {

    for (let i = 1; i <= altura; i++) {
        let espacios = " ".repeat(altura - i);
        let asteriscos = "*".repeat(2 * i - 1);

        console.log(espacios + asteriscos);
    }

}