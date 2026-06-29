const randomNumber = Math.floor(Math.random() * 10) + 1;
let intentos = 0;
let acierto = false;

while (!acierto) {
    const num = pedirNumero("Adivina el número entre 1-10: ");
    if (num === null) continue;

    intentos++;

    if (num === randomNumber) {
        acierto = true;
    } else {
        console.log("¡Error! Vuelve a intentaralo");
    }
}

console.log("¡Correcto! has acerado en "+ intentos + " intentos");