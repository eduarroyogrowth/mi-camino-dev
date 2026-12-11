// 1. Fabricamos la máquina (la función)
function calcularGananciaNeta(costo: number, precio: number, cantidad: number): number {
  const gananciaUnitaria: number = precio - costo;
  const gananciaBruta: number = gananciaUnitaria * cantidad;
  const impuesto: number = gananciaBruta * 0.18;

  // "return" saca el resultado final hacia afuera de la máquina
  return gananciaBruta - impuesto;
}

// 2. Encendemos la máquina con los datos del Día 1
const gananciaPan: number = calcularGananciaNeta(4.50, 12.00, 18);
console.log("Ganancia neta del pan:", gananciaPan);

const gananciaCrochet: number = calcularGananciaNeta(5.00, 100.00, 18);
console.log("Ganancia neta del crochet:", gananciaCrochet);

//SIGUIENTE PASO: Agrupar los datos de cada producto (nombre, costo, precio) en un solo paquete usando un objeto o interface
