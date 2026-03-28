# Opciones de Menú para Comprobante de Percepción

Este helper define las opciones del menú desplegable en la pantalla de "Comprobante de Percepción".

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `property`: Indica si la opción depende de un permiso específico del usuario.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado del comprobante (`row.situac`, `row.situacfe`) u otras propiedades.

## Opciones y Condiciones de Visibilidad

1. **Imprimir**
   - Sin condición, siempre visible.

2. **Modificar**
   - `condition`: Solo si el comprobante está `EMITIDA`.

3. **Enviar a Cta.Cte.**
   - `condition`: Solo si el comprobante está `EMITIDA`.

4. **Anular**
   - `condition`: Solo si el comprobante está en `[EMITIDA, CTA_CTE]`.

5. **Enviar a SUNAT**
   - `condition`: Solo si el comprobante está en `CTA_CTE` y `row.situacfe` está en `[null, 0, 2]`.

6. **Actualizar CDR**
   - `condition`: Solo si el comprobante está en `CTA_CTE` y `row.situacfe != 0`.

7. **Acciones (submenu)**
   - `condition`: Solo si el comprobante está en `CTA_CTE` y `row.situacfe != 0`.
   - `submenu`: Descargar XML, Descargar CDR, Descargar PDF.

8. **Gestión de cobranza**
   - Sin condición, siempre visible.

9. **Trazabilidad**
   - Sin condición, siempre visible.

10. **Detalle documento**
    - Sin condición, siempre visible.

11. **Documentos Adjuntos**
    - Sin condición, siempre visible.

12. **Seguimiento documento**
    - Sin condición, siempre visible.

## Parámetros
- `row`: Objeto de tipo `ComprobantePercepcionResponse` que representa el comprobante actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---
> **Referencia:**
> Archivo fuente: `src/app/modulos/comercial/percepcion/comprobante-percepcion/helper/crear-opciones-menu-list.ts`
> Modelo: `ComprobantePercepcionResponse`