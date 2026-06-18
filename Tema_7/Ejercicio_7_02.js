const readLine = require("readline-sync");

function calcularArea(radio) {

    const pi = 3.14;
    const area = pi * (radio ** 2);
    console.log("El área de tu circunferencia es: " + area);
}

const radio = readLine.question("Introduce el radio de tu circunferencia: ");

if (isNaN(radio)) {
    console.log("No has introducido un dato válido");
} else {
    calcularArea(radio);
}
