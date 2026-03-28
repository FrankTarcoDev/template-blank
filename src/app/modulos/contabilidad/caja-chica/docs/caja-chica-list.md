# Opciones de Menú para Documento: Caja Chica

Este archivo documenta el helper que crea las opciones del menú desplegable en la pantalla de Caja Chica.

## Descripción
Helper para opciones de menú contextual en la pantalla de Caja Chica.

## Tabla maestra
Cabecera: COMPR040

Detalle: COMPR010

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `property`: Indica si la opción depende de un permiso específico del usuario.
- `factor`: Indica si la opción depende de un factor externo relevante para la lógica de negocio (por ejemplo, flujo de caja).
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado del registro u otras propiedades.

## Permisos y Factores Especiales

- `PROPIEDAD 54 - Descontabilizar asiento`: Permiso necesario para realizar la acción de descontabilizar un asiento. Este permiso es crucial para garantizar que solo los usuarios autorizados puedan modificar asientos contabilizados.
- `FACTOR 451 - FLUJO DE CAJA`: Factor que indica si existe un flujo de caja asociado. Este factor es importante para determinar la disponibilidad de ciertas opciones en el menú, especialmente aquellas relacionadas con la gestión de flujos de caja.

## Opciones y Condiciones de Visibilidad

1. **Descontabilizar**
   - `property`: `PERMISOS.descontabilizarAsiento`
   - `condition`: `row.situac == SITUACIONES.CONTABILIZADO`
   - `action`: Ejecuta `fns.descontabilizar(row)`

2. **Anular**
   - `condition`: `row.situac` está en `[SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO]`
   - `action`: Ejecuta `fns.anular(row)`

3. **Modificar**
   - `condition`: `row.situac` está en `[SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO]`
   - `action`: Ejecuta `fns.modificar(row)`

4. **Aprobar / Desaprobar**
   - `condition`: `row.situac` está en `[SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO]` y `row.aprobado == ESTADOS_CAJA.EN_ESPERA`
   - `action`: Ejecuta `fns.aprobar(row)`

5. **Imprimir asiento contabilizado**
   - `condition`: `row.situac == SITUACIONES.CONTABILIZADO`
   - `action`: Ejecuta `fns.imprimirContabilizado(row)`

6. **Imprimir caja chica**
   - `condition`: `row.aprobado != ESTADOS_CAJA.EN_SOLICITUD`
   - `action`: Ejecuta `fns.imprimirCaja(row)`

7. **Historial de aprobación**
   - `action`: Ejecuta `fns.historial(row)`

8. **Ver detalle de documento**
   - `condition`: `row.aprobado != ESTADOS_CAJA.EN_SOLICITUD`
   - `action`: Ejecuta `fns.detalleDocumento(row)`

9. **Flujo de caja**
   - `factor`: `FACTORES.tieneFlujoDeCaja`
   - `condition`: `row.situac == SITUACIONES.CONTABILIZADO`
   - `action`: Ejecuta `fns.flujoCaja(row)`

10. **Documentos adjuntos**
    - `action`: Ejecuta `fns.adjuntos(row)`

## Parámetros
- `row`: Objeto de tipo `CajaChicaContableResponse` que representa la caja chica actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---

> **Referencia:**
> Archivo fuente: `src/app/modulos/contabilidad/caja-chica/helper/crear-opciones-menu-list.ts`
> Modelo: `CajaChicaContableResponse`