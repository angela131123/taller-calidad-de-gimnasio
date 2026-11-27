const { calcularTotal, validarEntradas } = require('./calculadora');

describe('Casos normales', () => {
  test('cobra un mes para una persona sin descuento', () => {
    const entrada = [1, 1];

    const total = calcularTotal(...entrada);

    expect(total).toBe(80_000);
  });

  test('cobra seis meses para dos personas sin descuento', () => {
    const entrada = [6, 2];

    const total = calcularTotal(...entrada);

    expect(total).toBe(960_000);
  });

  test('descuenta el 8 % en doce meses para dos personas', () => {
    const entrada = [12, 2];

    const total = calcularTotal(...entrada);

    expect(total).toBe(1_766_400);
  });
});

describe('Casos borde', () => {
  test('aplica el 8 % justo en doce meses para una persona', () => {
    const entrada = [12, 1];

    const total = calcularTotal(...entrada);

    expect(total).toBe(883_200);
  });

  test('once meses todavía se cobran sin descuento', () => {
    const entrada = [11, 1];

    const total = calcularTotal(...entrada);

    expect(total).toBe(880_000);
  });

  test('rechaza cero meses al calcular el total', () => {
    const entrada = [0, 1];

    const calcular = () => calcularTotal(...entrada);

    expect(calcular).toThrow(RangeError);
  });

  test('rechaza una cantidad negativa de personas', () => {
    const entrada = [6, -1];

    const valido = validarEntradas(...entrada);

    expect(valido).toBe(false);
  });

  test('rechaza los meses ingresados como texto', () => {
    const entrada = ['12', 1];

    const valido = validarEntradas(...entrada);

    expect(valido).toBe(false);
  });
});
