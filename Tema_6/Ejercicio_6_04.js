const readLine = require("readline-sync");

const num = readLine.question("Introduce un número: ");

if (isNaN(num)) {
    console.log("El valor introducido no es un número.");
} else {
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}