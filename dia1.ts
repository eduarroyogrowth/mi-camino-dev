// string = texto (siempre va entre comillas)
const producto: string = "Pan de masa madre";

// number = números enteros o decimales (nunca llevan comillas)
const costoInsumos: number = 4.50;
const precioVenta: number = 12.00;

// Operacoión matemática usando tus variables
const gananciaUnitaria: number = precioVenta - costoInsumos;

// console.log muestra el resultado en pantalla
console.log("producto: ", producto);
console.log("Ganacia por unidad: ", gananciaUnitaria);

// Tu primer reto atómico

const cantidadVendida: number = 18;
const gananciaBruta: number = cantidadVendida*gananciaUnitaria;
const impuesto: number = 0.18*gananciaBruta;
const gananciaNeta: number = gananciaBruta - impuesto;
console.log("Ganancia bruta: ", gananciaBruta);
console.log("impuesto: ", impuesto);
console.log("Ganancia neta: ", gananciaNeta);

// SIGUIENTE PASO: Convertir este cálculo en una función reutilizable para evaluar distintos productos sin repetir código.
