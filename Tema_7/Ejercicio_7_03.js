const readLine = require("readline-sync");

function calcularAreaLongitud(radio) {

    const pi = 3.14;
    const area = pi * (radio ** 2);
    const longitud = pi * 2 * radio;
    console.log("El área de tu circunferencia es: " + area);
    console.log("La longitud de tu circunferencia es: " + longitud);

}

const radio = readLine.question("Introduce el radio de tu circunferencia: ");

if (isNaN(radio)) {
    console.log("No has introducido un dato válido");
} else {
     calcularAreaLongitud(radio);
}
