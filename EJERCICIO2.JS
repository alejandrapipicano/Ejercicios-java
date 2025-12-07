let lista = [1,5,2,4,6,7];


//Aleatoriamente alterno los valores al compararlos


lista.sort((a,b)=>Math.random()>=0.5?-1:1);


//Ver el resultado


console.log(lista);