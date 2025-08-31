/*
let numUsuario = parseInt(prompt("Ingresa un numero mayor a 10"));

if(numUsuario >= 10){
    console.log("Genial")
}else{
    console.log("Mal");
}
    */


// let port ;

// if(port){
//     console.log("Deficion de puerto correcto");
// }else{
//     console.error("Error en puerto");
// }

let num1 = parseInt(prompt("Ingresa el primer número")); 
let num2 = parseInt(prompt("Ingresa el segundo número")); 
let num3 = parseInt(prompt("Ingresa el tercer número")); 

if (num1 > num2 && num1 > num3) {
    console.log("El número mayor es num1:", num1);
} else if (num2 > num1 && num2 > num3) {
    console.log("El número mayor es num2:", num2);
} else if (num3 > num1 && num3 > num2) {
    console.log("El número mayor es num3:", num3);
} else {
    console.log("Hay números iguales entre los mayores");
}

if (num1 < num2 && num1 < num3) {
    console.log("El número menor es num1:", num1);
} else if (num2 < num1 && num2 < num3) {
    console.log("El número menor es num2:", num2);
} else if (num3 < num1 && num3 < num2) {
    console.log("El número menor es num3:", num3);
} else {
    console.log("Hay números iguales entre los menores");
}
