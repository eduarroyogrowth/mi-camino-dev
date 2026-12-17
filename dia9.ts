// 1. MOLDE DE PRODUCTO (interface = plano de cada ficha del catálogo)
interface Producto {
  nombre: string;
  costo: number;
  precio: number;
  cantidad: number;
}

// 2. MOLDE DE LA API DE INTERNET (un objeto con otro objeto adentro)
interface RespuestaDivisas {
  base_code: string;
  rates: {
    PEN: number;
    EUR: number;
  };
}

// 3. MÁQUINA DE CÁLCULO (recibe un Producto y entrega el resultado con return)
function calcularGananciaNeta(item: Producto): number {
  const gananciaUnitaria: number = item.precio - item.costo;
  const gananciaBruta: number = gananciaUnitaria * item.cantidad;
  const impuesto: number = gananciaBruta * 0.18;

  return gananciaBruta - impuesto;
}

// 4. CATÁLOGO REAL (corchetes [] = lista; llaves {} = cada ficha; comas = separan)
const catalogo: Producto[] = [
  { nombre: "Pan de masa madre", costo: 4.50, precio: 12.00, cantidad: 18 },
  { nombre: "Crochet", costo: 5.00, precio: 10.00, cantidad: 16 },
  { nombre: "Focaccia", costo: 3.00, precio: 9.50, cantidad: 12 },
  { nombre: "Conejito", costo: 20.00, precio: 40.00, cantidad: 4 }
];

// 5. FUNCIÓN PRINCIPAL (async = habrá espera de internet)
async function generarReporteEnDolares(): Promise<void> {
  // Abrimos el vuelo protegido con try
  try {
    console.log("Consultando tipo de cambio actual...");

    // Primer await: esperamos a que el servidor conteste
    const respuesta = await fetch("https://open.er-api.com/v6/latest/USD");

    // El signo ! significa NO. Si NO está bien, tiramos de la cuerda hacia catch
    if (!respuesta.ok) {
      throw new Error("El servidor no respondió correctamente.");
    }

    // Segundo await: esperamos a traducir el paquete crudo a objeto TypeScript
    const datos: RespuestaDivisas = await respuesta.json();

    // Usamos const porque el tipo de cambio del día no va a cambiar durante el reporte
    const tipoCambio: number = datos.rates.PEN;

    console.log("Tipo de cambio hoy: 1 USD = S/", tipoCambio.toFixed(2));
    console.log("--- REPORTE DE GANANCIAS ---");

    // Usamos let AFUERA del bucle porque este valor irá sumando cada vuelta
    let totalSoles: number = 0;

    // Bucle for...of: saca un producto a la vez de "catalogo" y lo llama "item"
    for (const item of catalogo) {
      const gananciaSoles: number = calcularGananciaNeta(item);
      const gananciaDolares: number = gananciaSoles / tipoCambio;

      // Resuelve primero la suma de la derecha y guarda el nuevo total a la izquierda
      totalSoles = totalSoles + gananciaSoles;

      console.log(
        item.nombre,
        "-> S/", gananciaSoles.toFixed(2),
        "| USD $", gananciaDolares.toFixed(2)
      );
    }

    // Al salir del bucle, dividimos el gran total acumulado entre el tipo de cambio
    const totalDolares: number = totalSoles / tipoCambio;
    const totalEuros: number = totalDolares * datos.rates.EUR;

    console.log("----------------------------");
    console.log("TOTAL EN SOLES: S/", totalSoles.toFixed(2));
    console.log("TOTAL EN DÓLARES: $", totalDolares.toFixed(2));
    console.log("TOTAL EN EUROS: €", totalEuros.toFixed(2));


  } catch {
    console.log("No se pudo generar el reporte. Revisa tu conexión a internet.");
  }
}

// 6. Encendemos la función principal
generarReporteEnDolares();

// SIGUIENTE PASO: Dividir nuestro código en archivos separados usando import y export (arquitectura modular).
export {};