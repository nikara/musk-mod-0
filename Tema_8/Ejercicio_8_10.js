const readline = require("readline-sync");

function esValido(secuencia) {
    let pila = [];
    let pares = {
        ")": "(",
        "]": "[",
        "}": "{"
    };

    for (let char of secuencia) {
        if (["(", "[", "{"].includes(char)) {
            pila.push(char);
        } else {
            if (pila.pop() !== pares[char]) {
                return false;
            }
        }
    }

    return pila.length === 0;
}

let secuencia = readline.question("Introduce secuencia: ");
if (secuencia == "") {
    console.log("Dato invalido");

} else {
    console.log(esValido(secuencia) ? "Correcta" : "Incorrecta");
}