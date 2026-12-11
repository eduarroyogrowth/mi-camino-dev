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

const catalogo: Producto[] = [
    {nombre: "Pan de masa madre", costo: 4.50, precio: 12.00, cantidad: 18},
    {nombre: "Crochet", costo: 5.00, precio: 10.00, cantidad: 16},
    {nombre: "Focaccia", costo: 3.00, precio: 9.50, cantidad: 12},
    {nombre: "Conejito", costo: 20.00, precio: 40.00, cantidad: 4}
];

// Filtramos los productos con ganancia neta mayor (>) a 65
const masRentables: Producto[] = catalogo.filter(
    (item) => calcularGananciaNeta(item) > 65
);

console.log("Productos más rentables", masRentables);

// Filtramos los porductos económicos
const productosEconomicos: Producto[] = catalogo.filter(
    (item) => item.precio <= 10
)

console.log("Productos económicos:", productosEconomicos);

export {}