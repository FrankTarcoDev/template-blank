# Opciones de Menú para Documento: Mantener Asiento

Este archivo documenta el helper que crea las opciones del menú desplegable en la pantalla de Mantener Asiento.

## Descripción
Helper para opciones de menú contextual en la pantalla de Mantener Asiento.

## Tabla maestra
Cabecera: ASIENHEA

Detalle: ASIENDET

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
   - `condition`: `row.situac == 2` (asiento contabilizado)

2. **Anular**
   - `condition`: `row.situac` está en `[0, 1]` (asiento modificable)

3. **Modificar**
   - `condition`: `row.situac` está en `[0, 1]` (asiento modificable)

4. **Imprimir asiento contabilizado**
   - `condition`: `row.situac == 2` (asiento contabilizado)

5. **Imprimir asiento proceso**
   - Sin condición, siempre visible

6. **Exportar detalle del asiento**
   - Sin condición, siempre visible

7. **Exportar detalle del asiento desglozado**
   - Sin condición, siempre visible

8. **Eliminar relación cheque**
   - `condition`: `row.situac == 9` y `row.referencia` no es vacío ni nulo

9. **Flujo de caja**
   - `factor`: `FACTORES.tieneFlujoDeCaja`
   - `condition`: `row.situac == 2` (asiento contabilizado)

## Parámetros
- `row`: Objeto de tipo `MantenerAsientoResponse` que representa el asiento actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---

> **Referencia:**
> Archivo fuente: `src/app/modulos/contabilidad/mantener-asiento/helper/crear-opciones-menu-list.ts`
> Modelo: `MantenerAsientoResponse`