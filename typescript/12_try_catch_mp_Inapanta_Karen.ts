console.log('Iniciando sistema de balizas y telemetría - Airport...');
try {
  const lecturaVuelo = '{"Combustible": }';
  const datosVuelo = JSON.parse(lecturaVuelo);
  console.log('Datos de vuelo leídos correctamente:', datosVuelo);
} catch (error) {
  console.error('Error al leer los datos de telemetría:', error);
} finally {
  console.log('Finalizando verificación de telemetría...');
}
console.log('Sistema de telemetría finalizado.');

function calcularCombustibleRestante(combustible: number, consumo: number, reserva: number): number {
  if (consumo > combustible) {
    throw new Error('El consumo de vuelo no puede ser mayor que el combustible disponible.');
  }
  return combustible - consumo - reserva;
}

try {
  const combustibleRestante = calcularCombustibleRestante(7000, 3000, 1000);
  console.log(`Combustible restante en aeronave: ${combustibleRestante} kWh`);
} catch (error) {
  console.error('Error al calcular el combustible restante:', error);
}