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

var calcularTotal = (venta, comision) => venta + comision;
    


var mostrarResultado = (vendedor, venta, comision, total) => { 
    var mensaje = `Vendedor: ${vendedor}
    Venta: $${venta.toFixed(2)}
    Comisión: $${comision.toFixed(2)}
    Total recibido: $${total.toFixed(2)}`;
    alert(mensaje);   
}
var mostrarResultado2 = (vendedor, venta, comision, total) => {
    var mensaje = `Vendedor: ${vendedor}\nVenta: $${venta.toFixed(2)}\nComisión: $${comision.toFixed(2)}\nTotal recibido: $${total.toFixed(2)}`;
    console.log(mensaje);
}

var procesarVentaConCallback = (vendedor, venta, lol) => {
    var comisionCalculada = calcularComision(venta);
    var totalCalculado = calcularTotal(venta, comisionCalculada);
    
    lol(vendedor, venta, comisionCalculada, totalCalculado);
}

procesarVentaConCallback(nombreVendedor, montoVenta, mostrarResultado);