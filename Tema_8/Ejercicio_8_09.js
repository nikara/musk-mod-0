const readline = require("readline-sync");

function balanceados(texto) {
    let contador = 0;

    for (let char of texto) {
        if (char === "(") contador++;
        if (char === ")") contador--;

        if (contador < 0) return false;
    }

    return contador === 0;
}

let texto = readline.question("Introduce texto: ");
if (texto == "") {

    console.log("Dato invalido");

} else {

    console.log(balanceados(texto) ? "Balanceados" : "No balanceados");
    
}