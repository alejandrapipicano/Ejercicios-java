const prompt = require('prompt-sync')({sigint: true});

function haySuma(lista, objetivo) {
    if (lista.length === 0) return false;
    if (lista.includes(objetivo)) return true;

    let ultimo = lista.pop();

    if (objetivo > ultimo) {
        return haySuma([...lista], objetivo - ultimo) || haySuma([...lista], objetivo);
    } else {
        return haySuma([...lista], objetivo);
    }
}

let entrada = prompt("Ingresa números positivos separados por coma: ");
let listaNumeros = entrada.split(',').map(Number);

let sumaObjetivo = Number(prompt("Ingresa la suma a buscar: "));

console.log("Lista:", listaNumeros);
console.log("Suma objetivo:", sumaObjetivo);

let resultado = haySuma(listaNumeros, sumaObjetivo);
console.log("¿Existe un subconjunto que sume el valor?", resultado);  