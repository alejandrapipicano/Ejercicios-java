const prompt = require('prompt-sync')();

function combinaciones(cadena, n) {
    if (n === 1) {
        return cadena.split('');
    } else {
        let resultado = [];
        for (let i = 0; i <= cadena.length - n; i++) {
            let letra = cadena[i];
            let subCombs = combinaciones(cadena.substring(i + 1), n - 1);
            subCombs = subCombs.map(comb => letra + comb);
            resultado.push(...subCombs);
        }
        return resultado;
    }
}

while (true) {
    let cadena = prompt("\nIngresa la cadena de caracteres (o 'salir' para terminar): ");
    if (cadena.toLowerCase() === 'salir') break;

    let n = parseInt(prompt("Ingresa el tamaño de las combinaciones: "), 10);
    if (isNaN(n) || n <= 0 || n > cadena.length) {
        console.log("Número inválido. Intenta nuevamente.");
        continue;
    }

    let combos = combinaciones(cadena, n);
    console.log("Combinaciones generadas:");
    console.log(combos.join(" - "));
}

console.log("\n¡Byeeeeeeeeeeee :)!");   