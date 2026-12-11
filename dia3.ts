// 1. Creamos el MOLDE (la interface)
interface Producto {
    nombre: string;
    costo: number;
    precio: number;
    cantidad: number;
}

// 2. Llenamos una FICHA (un objeto) usando este MOLDE
const pan: Producto = {
    nombre: "Pan de masa madre",
    costo: 4.50,
    precio: 12.00,
    cantidad: 18
};

// Mini reto: Calcuar la ganancia neta de un nuevo producto (crochet)

// Creamos un nuevo objeto
const crochet: Producto = {
    nombre: "Crochet",
    costo: 5.00,
    precio: 10.00,
    cantidad: 16
};

// 3. Ahora la maquina recibe el paquete completo en lugar de 3 números sueltos
function calcularGananciaNeta(item: Producto): number {
    const gananciaUnitaria: number = item.precio - item.costo;
    const gananciaBruta: number = gananciaUnitaria * item.cantidad;
    const impuesto: number = gananciaBruta * 0.18;

    return gananciaBruta - impuesto;
}

//Usamos el punto para leer el nombre y pasamos el paquete entero a la función
console.log("Producto:", pan.nombre);
console.log("Ganancia neta:", calcularGananciaNeta(pan));

console.log ("Producto:", crochet.nombre);
console.log ("Ganancia neta:", calcularGananciaNeta(crochet))

// SIGUIENTE PASO: Guardar varios productos juntos dentro de una lista (arreglo / array) para calcularlos todos de golpe.
export {};