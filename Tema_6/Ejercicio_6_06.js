const readLine = require("readline-sync");

const input = readLine.question("Introduce un año: ");
const num = parseInt(input);

if (isNaN(num)) {
    console.log("El valor introducido no es un número.");
} else {

    if((num % 4 == 0 && num % 100 !=0) || (num % 400 == 0)){
        console.log("El año " + num + " es bisiesto");
    } else {
        console.log("El año " + num + " no es bisiesto");

    }
    
}