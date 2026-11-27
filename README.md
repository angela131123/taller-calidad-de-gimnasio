# Taller final de Calidad del desarrollo de software

**CIAF · Tecnología en Desarrollo de Software**  
**Caso de negocio** · Suscripción de gimnasio

## Integrantes y tasa del equipo

| Integrante, en orden alfabético por apellido | Número de lista |
| --- | ---: |
| Madelyn Andrea Restrepo Llano | 18 |
| Isabella Rivera Lopez | 19 |
| Angela Maria Taba Bueno | 21 |

El primer apellido del equipo según el listado oficial es Restrepo. Por eso, **N = 18**. Al dividir 18 entre 5, el residuo es 3. La fórmula `(N % 5) + 5` da `3 + 5 = 8`, así que la tasa del equipo es **8 %**.

## Cómo cobra el gimnasio

La suscripción cuesta **$80.000 COP al mes por persona**. Se puede cotizar de **1 a 12 meses** y de **1 a 10 personas** en un mismo pago. Ambas cantidades deben ser números enteros.

1. Se multiplica la tarifa mensual por los meses y por el número de personas.
2. Si la duración es de **12 meses**, se descuenta el **8 %** del subtotal. Para las demás duraciones se cobra el subtotal completo.
3. Se devuelve el total en pesos colombianos. Si la entrada es inválida, la función lanza un `RangeError`.

Por ejemplo, 12 meses para 2 personas cuestan $1.920.000 antes del descuento. El 8 % equivale a $153.600 y el total es **$1.766.400**.

## Qué hace cada archivo JavaScript

- [`calculadora.js`](calculadora.js) define la tarifa y exporta `validarEntradas(meses, personas)` y `calcularTotal(meses, personas)`. La primera devuelve `true` o `false`. La segunda llama a la validación y devuelve el importe. Las dos funciones trabajan con sus argumentos y se pueden usar sin consola ni base de datos.
- [`calculadora.test.js`](calculadora.test.js) usa Jest. Cada prueba sigue el patrón **AAA**. Primero prepara los datos (*Arrange*), después llama a la función (*Act*) y finalmente compara el resultado con el esperado (*Assert*).

`package.json` define el comando de pruebas y `.gitignore` excluye las dependencias instaladas en `node_modules/`.

## Casos de prueba

Las entradas están en el orden **(meses, personas)**. Los resultados monetarios se expresan en COP.

| Caso | Tipo | Función | Entrada | Salida esperada |
| --- | --- | --- | --- | --- |
| Un mes para una persona | Normal | `calcularTotal` | `(1, 1)` | $80.000 |
| Seis meses para dos personas | Normal | `calcularTotal` | `(6, 2)` | $960.000 |
| Plan anual para dos personas | Normal | `calcularTotal` | `(12, 2)` | $1.766.400, con 8 % de descuento |
| Límite de 12 meses para una persona | Borde | `calcularTotal` | `(12, 1)` | $883.200, con 8 % de descuento |
| Mes anterior al descuento | Borde | `calcularTotal` | `(11, 1)` | $880.000 |
| Cero meses | Borde | `calcularTotal` | `(0, 1)` | `RangeError` |
| Número negativo de personas | Borde | `validarEntradas` | `(6, -1)` | `false` |
| Meses escritos como texto | Borde | `validarEntradas` | `("12", 1)` | `false` |

Los dos casos anuales comparan totales calculados a mano. Para una persona, $960.000 menos $76.800 da $883.200. Para dos personas, $1.920.000 menos $153.600 da $1.766.400.

## Cómo ejecutar las pruebas

En la carpeta del proyecto, con Node.js y npm instalados, ejecuta:

```sh
npm ci
npm test
```

En PowerShell, si la política de ejecución bloquea `npm`, usa `npm.cmd ci` y `npm.cmd test`.

### Resultado verificado

Jest reportó **8 pruebas aprobadas**. La imagen reproduce la salida real del comando con sus indicadores en verde.

![Salida de npm test con las ocho pruebas aprobadas](resultado-jest.png)

## Sustentación

1. Ejecutar `npm test` y ubicar los casos normales y los casos borde.
2. Cambiar temporalmente `(N % 5) + 5` a `(N % 5) + 6` en `calculadora.js`. Al ejecutar `npm test`, las dos pruebas del plan anual deben fallar porque el descuento sube al 9 %.
3. Restaurar `(N % 5) + 5` y repetir `npm test` para comprobar que todas pasan.
4. Mostrar el historial con `git log --oneline` y explicar cómo se incorporaron la configuración, la lógica, las pruebas y el informe.

github angela: https://github.com/angela131123/taller-calidad-de-gimnasio.git
