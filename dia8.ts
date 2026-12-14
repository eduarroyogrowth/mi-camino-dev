interface RespuestaDivisas {
  base_code: string;
  rates: {
    PEN: number;
    EUR: number;
    MXN: number;
  };
}

async function consultarTipoCambio(): Promise<void> {
  // 1. Abrimos la red de seguridad con "try"
  try {
    console.log("Conectando con el servidor...");

    const respuesta = await fetch("https://open.er-api.com/v6/latest/USD");

    // 2. Si la respuesta NO está bien (!respuesta.ok), disparamos una alarma hacia "catch"
    if (!respuesta.ok) {
      throw new Error("El servidor no pudo entregar los datos.");
    }

    const datos: RespuestaDivisas = await respuesta.json();
    const gananciaEnDolares: number = 110.7 / datos.rates.PEN;
    const gananciaEnEuros: number = gananciaEnDolares * datos.rates.EUR;

    // 3. Usamos .toFixed(2) para mostrar solo 2 decimales limpios
    console.log("1 Dólar en Soles (PEN):", datos.rates.PEN.toFixed(2));
    console.log("Ganancia del pan en USD: $" + gananciaEnDolares.toFixed(2));
    console.log("Ganancia del pan en EUR: €" + gananciaEnEuros.toFixed(2));

  } catch {
    // 4. Si falló el internet o saltó la alarma del "if", caemos aquí sin que explote el programa
    console.log("¡Ups! No pudimos conectar con el servicio de divisas.");
    console.log("Revisa tu conexión a internet o intenta más tarde.");
  }
}

consultarTipoCambio();

// SIGUIENTE PASO: Unir nuestro catálogo de productos con la API real para generar un reporte automático en Soles y Dólares.
export {};