# Opciones de Menú para Documentos Varios (Cuentas por Pagar)

Este helper define las opciones del menú desplegable para la pantalla de "Planilla de Documentos Varios" en el módulo de Cuentas por Pagar. Permite controlar la visibilidad y acciones disponibles según el estado de la planilla, los permisos del usuario y factores externos.

## Tabla maestra
Planilla de Documentos Varios (modelo: `CuentaPagarResponse`)

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `property`: Indica si la opción depende de un permiso específico del usuario.
- `factor`: Indica si la opción depende de un factor externo relevante para la lógica de negocio.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado del registro u otras propiedades.

## Permisos y Factores Especiales
- `PROPIEDAD 31 - Desaprobar planillas cuenta por pagar`: Permiso necesario para descontabilizar una planilla contabilizada.
- `FACTOR 451 - FLUJO DE CAJA`: Indica si la compañia tiene activo el proceso de "FLUJO DE CAJA".

## Opciones y Condiciones de Visibilidad

1. **Anular**
   - `condition`: `row.situac == SITUACIONES_PLANILLA.EMITIDA`
   - `action`: Ejecuta la función `anular(row)`

2. **Modificar**
   - `condition`: `row.situac == SITUACIONES_PLANILLA.EMITIDA`
   - `action`: Ejecuta la función `modificar(row)`

3. **Ver detalle documento**
   - `action`: Ejecuta la función `detalleDocumento(row)`

4. **Aprobar / Desaprobar**
   - `condition`: `row.situac == SITUACIONES_PLANILLA.EMITIDA && row.situacda == ESTADOS_PLANILLA.EN_ESPERA && this.configuraciones.aprobacionCxp && this.configuraciones.aprobacionPagos`
   - `action`: Ejecuta la función `aprobar(row)`

5. **Descontabilizar**
   - `property`: `PERMISOS.descontabilizarCuentasPagar`
   - `condition`: `row.situac == SITUACIONES_PLANILLA.CONTABILIZADA`
   - `action`: Ejecuta la función `descontabilizar(row)`

6. **Imprimir asiento contabilizado**
   - `condition`: `row.situac == SITUACIONES_PLANILLA.CONTABILIZADA`
   - `action`: Ejecuta la función `imprimirContabilizado(row)`

7. **Imprimir planilla**
   - `action`: Ejecuta la función `imprimirPlanilla(row)`

8. **Flujo de caja**
   - `factor`: `FACTORES.tieneFlujoDeCaja`
   - `condition`: `row.situac == SITUACIONES_PLANILLA.CONTABILIZADA`
   - `action`: Ejecuta la función `flujoDeCaja(row)`

9. **Archivo de pago masivo** (submenu)
   - `condition`: `row.situac != SITUACIONES_PLANILLA.ANULADA`
   - `submenu`:
     - **BCP**
       - `action`: Ejecuta la función `pagoBCP(row)`
     - **BBVA**
       - `action`: Ejecuta la función `pagoBBVA(row)`
     - **INTERBANK**
       - `action`: Ejecuta la función `pagoINTERBANK(row)`

10. **Documentos adjuntos**
    - `action`: Ejecuta la función `adjuntos(row)`

## Parámetros
- `row`: Objeto de tipo `CuentaPagarResponse` que representa el registro actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.
