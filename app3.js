//IF
/*
if (condicion  => true){
    //algo
}else{
    //este otro
}
    */
   
let num = parseInt(prompt("Ingresa un numero"));
if(num>=10){
    console.log("Es mayor o igual a 10");
}else{
    console.log("Es menor que 10");
}

let port = 3008;
if(port) {
    console.log("puerto correcto");

}else{
    console.log("error de puerto");
}