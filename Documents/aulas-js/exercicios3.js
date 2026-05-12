let estudiante1 = {

  nombre: "Ana",
  edad: "20",
  notas: [ 4,7,9],

};
let estudiante2 = {
    nombre: "Pedro",
    edad: "19", 
    notas: [ 9,8,8],

};
let estudiante3 = {
    nombre: "Maria",
    edad: "20",
    notas:[ 9,9,7],
};
let listaEstudiantes = [estudiante1, estudiante2, estudiante3];
let nuevoEstudiante = {nombre: "Carlos", edad:20, notas:[6, 7, 9]};
listaEstudiantes.push(nuevoEstudiante);
console.log(listaEstudiantes);
//acessando ao nombre de Ana
console.log("El nombre de la primera estudiate es")
console.log(listaEstudiantes[0])
console.log("la primera nota de Pedro es")
console.log(listaEstudiantes[1].notas[0])
//somando las notas de Ana
let somaAna =
listaEstudiantes[0].notas[0] +
listaEstudiantes[0].notas[1] +
listaEstudiantes[0].notas[2] ;
//dividiendo por tres para tener media
let mediaAna = somaAna / 3;
console.log("A media de Ana es:");
console.log(mediaAna)

