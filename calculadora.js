const TARIFA_MENSUAL = 80_000;
const N = 18;
const TASA_EQUIPO = (N % 5) + 5;

function validarEntradas(meses, personas) {
  return (
    Number.isInteger(meses) &&
    meses >= 1 &&
    meses <= 12 &&
    Number.isInteger(personas) &&
    personas >= 1 &&
    personas <= 10
  );
}

function calcularTotal(meses, personas) {
  if (!validarEntradas(meses, personas)) {
    throw new RangeError('Ingresa de 1 a 12 meses y de 1 a 10 personas, en enteros.');
  }

  const subtotal = TARIFA_MENSUAL * meses * personas;
  const descuento = meses === 12 ? (subtotal * TASA_EQUIPO) / 100 : 0;

  return subtotal - descuento;
}

module.exports = { calcularTotal, validarEntradas };
