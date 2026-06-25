/*
alert("¡Bienvenido al laboratorio de JavaScript!");
var usuario = prompt("¿Cuál es tu nombre?");
var edad = parseInt(prompt("¿Cuántos años tienes?"));

console.log("Iniciando laboratorio para " + usuario);

let esEstudiante = true; 

console.log("Tipo de 'edad':", typeof edad); 
console.log("Tipo de 'esEstudiante':", typeof esEstudiante); 

let saludo = `Hola ${usuario}, tienes ${edad} años.`;
console.log(saludo);

let cadenaMultilineas = `Este es un mensaje
que ocupa múltiples líneas
dentro de la consola gracias a las
plantillas literales de JavaScript.`;
console.log(cadenaMultilineas);

let saborFavorito = "chocolate"; 

if (saborFavorito === "chocolate") {
    console.log("¡Excelente elección! El chocolate es delicioso.");
} else {
    console.log(`El sabor seleccionado es ${saborFavorito}.`);
}

let opcionMenu = 2; 

switch (opcionMenu) {
    case 1:
        console.log("Has seleccionado la Opción 1: Ver perfil.");
        break;
    case 2:
        console.log("Has seleccionado la Opción 2: Configuración del sistema.");
        break;
    case 3:
        console.log("Has seleccionado la Opción 3: Salir.");
        break;
    default:
        console.log("Opción no válida. Inténtalo de nuevo.");
        break;
}

console.log("Iniciando bucle de iteraciones:");
for (let i = 0; i < 10; i++) {
    console.log(`Iteración número: ${i}`);
}

var mivariable = 5;
var mifuncion = function(){
    mivariable = mivariable * 2;
}; 
for(var f = 0; f < 10; f++){
    mifuncion();
    alert("El valor de mivariable es " + mivariable);
}

===================
// CLASE 2
===================

function saludo(){
    alert("¡Hola, mundo desde una función!");
}
saludo();

var x = 5;
function doblar(){
    x = x * 2;
}
for(var i = 0; i < 10; i++){
    doblar();
    console.log("El valor de x es " + x);
}
alert("X = " + x);

var y = parseInt(prompt("Ingresa un número para doblar:"));
var cuadrado = function(){
    return y * y;
}
var resultado = cuadrado();
alert("El cuadrado de " + y + " es " + resultado);

var z = parseInt(prompt("Ingresa un número para triplicar:"));
var triplicar = num => num * 3;

var resultado = triplicar(z);
alert("El triple de " + z + " es " + resultado);

var fn1= () => {
    alert("¡Hola desde la función flecha fn1!");
}
var fn2= () => {
    alert("¡Hola desde la función flecha fn2!");
}
var ejecutarFunciones = (fnc1, fnp2, num) => {
    if (num % 2 === 0) {
        fnc1();
    } else {
        fn2();
    }
}

var num = parseInt(prompt("Ingresa un número para decidir qué función ejecutar:"));
ejecutarFunciones(fn1, fn2, num);
*/

/*


====================
// CLASE 3 callback
====================
var mostrarMensaje = (msje) => {
    alert(msje);
}

var mostrarMensaje2 = (msje) => {
    console.log(msje);
}
var ejecutarFunciones = (fn, num) => {
    if (num % 2 === 0) {
        fn(`El número ${num} es par.`);
    }else {
        fn(`El número ${num} es impar.`);
    }
}
var num = parseInt(prompt("Ingresa un número para decidir qué mensaje mostrar:"));
ejecutarFunciones(mostrarMensaje2, num);
*/


var arreglonumerico = [100, 200, 300, 400, 500];
console.log(arreglonumerico);

var arregloCadenas = ["Hola", "Mundo", "JavaScript"];
console.log(arregloCadenas);

var arregloMixto = [1, "Hola", true, 3.14];
console.log(arregloMixto);

console.log("El primer elemento del arreglo es: " + arregloMixto[0]); 

arregloMixto[0] = "Adiós";
console.log("El primer elemento del arreglo después de la modificación es: " + arregloMixto[0]);

for(var i = 0; i < arregloMixto.length; i++){
    console.log(`Elemento [${i}]: ` + `${arregloMixto[i]}`);
}

//.forEach()
arregloMixto.forEach(elemento=>{ console.log(`${elemento}`); });

//.map()
var cuadrados = arreglonumerico.map(elem => elem * elem );
console.log(cuadrados);

var arrgloCadenasNuevo = arregloCadenas.map(elem => elem.length);
console.log(arrgloCadenasNuevo);

//.filter()
var numerosPares = arreglonumerico.filter(elem => elem > 200);
console.log(numerosPares);

var arreglomixtoNuevo = arregloMixto.filter(elem => typeof elem === "string").map(elem => elem.length);
console.log(arreglomixtoNuevo);

//.find()
var primerNumeroMayorQue300 = arreglonumerico.find(elem => elem > 300);
console.log("El primer número mayor que 300 es: " , primerNumeroMayorQue300);

//reduce()
var sumaTotal = arreglonumerico.reduce((acumulador, elem) => acumulador + elem, 0);
console.log("La suma total de los elementos del arreglo es: " , sumaTotal);

//some()
var hayNumeroMayorQue400 = arreglonumerico.some(elem => elem > 400);
console.log("¿Hay algún número mayor que 400? " , hayNumeroMayorQue400);

//<<<<<<<<OBJETOS>>>>>>>>//

var persona = {
    nombre: "Juan",
    edad: 20,
    profesion: "Desarrollador",
    saludar: function(){
        console.log(`Hola, soy ${this.nombre} y trabajo como ${this.profesion}.`);
    },
    mostrarEdad: function() {
        console.log(`Tengo ${this.edad} años.`);
    }
};
console.log("persona", persona);
console.log("Nombre de la persona: " , persona.nombre);
persona.saludar();
persona.mostrarEdad();