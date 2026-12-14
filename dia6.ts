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

const catalogo: Producto [] = [
  { nombre: "Pan de masa madre", costo: 4.50, precio: 12.00, cantidad: 18 },
  { nombre: "Crochet", costo: 5.00, precio: 10.00, cantidad: 16 },
  { nombre: "Focaccia", costo: 3.00, precio: 9.50, cantidad: 12 },
  { nombre: "Conejito", costo: 20.00, precio: 40.00, cantidad: 4 }
];

// Transformamos cada objeto Producto en un texto limpio para clientes (string[])
const menuPublico: string[] = catalogo.map((item) => {
  return item.nombre + " - Precio: " + item.precio;
});

console.log("Menú para clientes:", menuPublico);

interface ReporteGanancia {
  nombre: string;
  ganancia: number;
}
const reporte: ReporteGanancia[] = catalogo.map((item) => {
  return {
    nombre: item.nombre,
    ganancia: calcularGananciaNeta(item)
  };
});

console.log("Reporte final:", reporte)

export {}

// SIGUIENTE PASO: Hacer nuestra primera petición a una API real de internet usando fetch y async/await.
