const readline = require("readline-sync");

function esPrimo(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }

    return true;
}

let num = Number(readline.question("Introduce un numero: "));
if (isNaN(num)) {

    console.log("Dato invalido");

} else {

    console.log(esPrimo(num) ? "Es primo" : "No es primo");

}