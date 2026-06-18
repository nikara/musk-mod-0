const readLine = require("readline-sync");

const randomNumber = Math.floor(Math.random() * 10) + 1;
let intentos = 1;
do {
    input = readLine.question("¡Advina el número aleatorio entre 1 y 10! ");

    if (isNaN(input)) {
        console.log("El valor introducido no es un numero");
    } else if (randomNumber != input) {
         intentos++;
         input = readLine.question("Has fallado :( ¡Vuelve a intentarlo! ");
    }

} while (isNaN(input) || input != randomNumber);

console.log("¡Correcto! ¡Lo has conseguido " + (intentos == 1 ? "a la primera!" : "en " + intentos + " intentos"));