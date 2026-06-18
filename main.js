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
    