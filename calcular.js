//crear un programa que solicite el nombre del vendedor y el monto de la venta
//crear una funcion tradicional para calcular el 5% de comicion
//crear una funcion flecha para calcular el total recibido
//crear una funcion que reciba un collback, que reciba venta y el calculo de la comicion
//mostrar el resultado con un alert y en consola

var nombreVendedor = prompt("Ingresa el nombre del vendedor:");
var montoVenta = parseFloat(prompt("Ingresa el monto de la venta:"));

var calcularComision = function(venta) {
    return venta * 0.05;
}

var calcularTotal = (venta, comision) => {
    return venta + comision;
}

var mostrarResultado = (vendedor, venta, comision, total) => {
    var mensaje = `Vendedor: ${vendedor}\nVenta: $${venta.toFixed(2)}\nComisión: $${comision.toFixed(2)}\nTotal recibido: $${total.toFixed(2)}`;
    alert(mensaje);
    console.log(mensaje);
}

var comision = calcularComision(montoVenta);
var total = calcularTotal(montoVenta, comision);
mostrarResultado(nombreVendedor, montoVenta, comision, total);