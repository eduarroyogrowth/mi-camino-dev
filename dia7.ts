// 1. Molde de los datos que nos enviará el servidor de internet
interface RespuestaDivisas {
  base_code: string;
  rates: {
    PEN: number;
    EUR: number;
    MXN: number;
  };
}

// 2. "async" avisa que esta función va a esperar una respuesta de internet
async function consultarTipoCambio(): Promise<void> {
  console.log("Conectando con el servidor...");

  // "fetch" va a la URL y "await" pausa esta línea hasta que llegue la respuesta
  const respuesta = await fetch("https://open.er-api.com/v6/latest/USD");

  // ".json()" traduce el paquete crudo de internet a un objeto limpio de TypeScript
  const datos: RespuestaDivisas = await respuesta.json();

  // Usamos el punto dos veces para entrar a "datos" y luego adentro de "rates"
  console.log("Moneda base:", datos.base_code);
  console.log("1 Dólar en Soles (PEN):", datos.rates.PEN);
  console.log("1 Dólar en Euros (EUR):", datos.rates.EUR);

const gananciaEnDolares: number = 110.7 / datos.rates.PEN;
console.log("Ganancia del pan en USD:", gananciaEnDolares);
}

// 3. Encendemos la función
consultarTipoCambio();

// SIGUIENTE PASO: Proteger nuestra petición con try/catch por si se cae el internet al llamar a la API.
export {};