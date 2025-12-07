const prompt = require('prompt-sync')({sigint: true});

function calcularAreaRectangulo(a, b, c, d) {
    let dx1 = a.x - b.x;
    let dy1 = a.y - b.y;
    let dx2 = a.x - c.x;
    let dy2 = a.y - c.y;
    let dx3 = a.x - d.x;
    let dy3 = a.y - d.y;

    let dist1 = Math.sqrt(dx1*dx1 + dy1*dy1);
    let dist2 = Math.sqrt(dx2*dx2 + dy2*dy2);
    let dist3 = Math.sqrt(dx3*dx3 + dy3*dy3);

    let diagonal = dist1;
    let lado1 = dist2;
    let lado2 = dist3; 

    if (dist2 > diagonal) {
        diagonal = dist2;
        lado1 = dist1;
        lado2 = dist3;
    }
    if (dist3 > diagonal) {
        diagonal = dist3;
        lado1 = dist1;
        lado2 = dist2;
    }

    return lado1 * lado2;
}

function leerPunto(nombre) {
    let x = Number(prompt(`Ingresa coordenada x de ${nombre}: `));
    let y = Number(prompt(`Ingresa coordenada y de ${nombre}: `));
    return {x: x, y: y};
}

let p1 = leerPunto("punto 1");
let p2 = leerPunto("punto 2");
let p3 = leerPunto("punto 3");
let p4 = leerPunto("punto 4");

let area = calcularAreaRectangulo(p1, p2, p3, p4);
console.log("Área del rectángulo:", area);
