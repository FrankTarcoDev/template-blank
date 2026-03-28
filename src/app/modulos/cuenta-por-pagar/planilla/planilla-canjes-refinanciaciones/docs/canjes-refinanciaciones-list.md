# Opciones de Menú para Canjes y Refinanciaciones (Cuentas por Pagar)

Este helper define las opciones del menú desplegable para la pantalla de "Planilla de Canjes y Refinanciaciones" en el módulo de Cuentas por Pagar. Permite controlar la visibilidad y acciones disponibles según el estado de la planilla y los permisos del usuario.

## Tabla maestra
Planilla de Canjes y Refinanciaciones (modelo: `CuentaPagarResponse`)

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `property`: Indica si la opción depende de un permiso específico del usuario.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado del registro u otras propiedades.

## Permisos y Factores Especiales
- `PROPIEDAD 31 - Desaprobar planillas cuenta por pagar`: Permiso necesario para descontabilizar una planilla contabilizada.

## Opciones y Condiciones de Visibilidad

1. **Anular**
   - `condition`: `row.situac == SITUACIONES_PLANILLA.EMITIDA`
   - `action`: Ejecuta la función `anular(row)`

2. **Modificar**
   - `condition`: `row.situac == SITUACIONES_PLANILLA.EMITIDA`
   - `action`: Ejecuta la función `modificar(row)`

3. **Ver detalle documento**
   - `action`: Ejecuta la función `detalleDocumento(row)`

4. **Descontabilizar**
   - `property`: `PERMISOS.descontabilizarCuentasPagar`
   - `action`: Ejecuta la función `descontabilizar(row)`

5. **Aprobar**
   - `action`: Ejecuta la función `aprobar(row)`

6. **Imprimir asiento contabilizado**
   - `action`: Ejecuta la función `imprimirContabilizado(row)`

7. **Imprimir planilla**
   - `action`: Ejecuta la función `imprimirPlanilla(row)`

8. **Documentos adjuntos**
   - `action`: Ejecuta la función `adjuntos(row)`

## Parámetros
- `row`: Objeto de tipo `CuentaPagarResponse` que representa el registro actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.
