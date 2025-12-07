
let tabla = [
    ["Juan", 20],
    ["Maria", 25],
    ["Juliana", 22],
    ["Carlos", 30]
];

function filterTable(texto) {
    let dato = texto.toLowerCase();      
    let resultados = [];                 

     
    for (let i = 0; i < tabla.length; i++) {
        let fila = tabla[i];

        let contenido = (fila[0] + " " + fila[1]).toLowerCase();

        if (contenido.includes(dato)) {
            resultados.push(fila); 
        }
    }

    
    console.log("Filtro: " + texto);
    console.log(resultados);
    console.log("-----------------------");
}

filterTable("J");     
filterTable("Ju");   
filterTable("ma");    
  



