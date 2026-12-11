interface Producto {
    nombre: string;
    costo: number;
    precio: number;
    cantidad: number;
}

function calcularGananciaNeta(item: Producto): number {
    const gananciaUnitaria: number = item.precio - item.costo;
    const gananciaBruta: number = gananciaUnitaria * item.cantidad;
    const impuesto: number = gananciaBruta * 0.18;

    return gananciaBruta - impuesto;
}

// 1. Creamos una lista (array) usando corchetes []
const catalogo: Producto[] = [
    {nombre: "Pan de masa madre", costo: 4.50, precio: 12.00, cantidad: 18},
    {nombre: "Crochet", costo: 5.00, precio: 10.00, cantidad: 16},
    {nombre: "Focaccia", costo: 3.00, precio: 9.50, cantidad: 12},
    {nombre: "Conejito", costo: 20.00, precio: 40.00, cantidad: 4}   
];

// 2. Recorremos la lista producto por producto automáticamente
let gananciaTotal: number = 0;

for (const item of catalogo) {
    const ganancia: number = calcularGananciaNeta(item);
    gananciaTotal = gananciaTotal + ganancia;
    console.log(item.nombre, "-> Ganancia neta:", ganancia);
}
console.log("GANANCIA TOTAL:", gananciaTotal);
export {}


// SIGUIENTE PASO: Filtrar la lista con .filter() para mostrar solo los productos más rentables.