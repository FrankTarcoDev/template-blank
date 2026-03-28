# Opciones de Menú para Cobranza

Este helper define las opciones del menú desplegable para la pantalla de "Planilla de Cobranza" en el módulo de Cuentas por Cobrar. Permite controlar la visibilidad y acciones disponibles según el estado de la planilla, los permisos del usuario y factores externos.

## Tabla maestra
Planilla de Cobranza (modelo: `PlanillaCxcResponse`)

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `property`: Indica si la opción depende de un permiso específico del usuario.
- `factor`: Indica si la opción depende de un factor externo relevante para la lógica de negocio.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado del registro u otras propiedades.

## Permisos y Factores Especiales
- `PROPIEDAD 17 - Desaprobar planillas cuenta corriente`: Permiso necesario para descontabilizar una planilla contabilizada.
- `FACTOR 451 - FLUJO DE CAJA`: Indica si la compañia tiene activo el proceso de "FLUJO DE CAJA".

## Opciones y Condiciones de Visibilidad

1. **Descontabilizar**
   - `property`: `PERMISOS.descontabilizarCuentasCobrar`
   - `condition`: `row.situac == SITUACIONES_PLANILLA.CONTABILIZADA`
   - `action`: Ejecuta la función `descontabilizar(row)`

2. **Anular**
   - `condition`: `row.situac == SITUACIONES_PLANILLA.EMITIDA`
   - `action`: Ejecuta la función `anular(row)`

3. **Modificar**
   - `condition`: `row.situac == SITUACIONES_PLANILLA.EMITIDA`
   - `action`: Ejecuta la función `modificar(row)`

4. **Imprimir asiento contabilizado**
   - `condition`: `row.situac == SITUACIONES_PLANILLA.CONTABILIZADA`
   - `action`: Ejecuta la función `imprimirContabilizado(row)`

5. **Imprimir planilla**
   - `action`: Ejecuta la función `imprimirPlanilla(row)`

6. **Imprimir constancia**
   - `action`: Ejecuta la función `imprimirConstancia(row)`

7. **Enviar por correo**
   - `action`: Ejecuta la función `enviarCorreo(row)`

8. **Ver detalle de documento**
   - `action`: Ejecuta la función `detalleDocumento(row)`

9. **Flujo de caja**
   - `factor`: `FACTORES.tieneFlujoDeCaja`
   - `condition`: `row.situac == SITUACIONES_PLANILLA.CONTABILIZADA`
   - `action`: Ejecuta la función `flujoCaja(row)`

10. **Documentos adjuntos**
    - `action`: Ejecuta la función `adjuntos(row)`

## Parámetros
- `row`: Objeto de tipo `PlanillaCxcResponse` que representa el registro actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.
