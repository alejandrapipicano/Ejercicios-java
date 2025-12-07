
var fila1 = "Juan";
var fila2 = "Maria";
var fila3 = "Julia";
var fila4 = "Pedro";


var filtro = "ju";  

filtro = filtro.toLowerCase();
var i;
for (i = 1; i <= 4; i++) {
    var dato;
    if (i === 1) dato = fila1;
    if (i === 2) dato = fila2;
    if (i === 3) dato = fila3;
    if (i === 4) dato = fila4;
    dato = dato.toLowerCase();
    var posicion = dato.indexOf(filtro);
    if (posicion !== -1) {
        console.log("Coincide:", dato);
    }
}



