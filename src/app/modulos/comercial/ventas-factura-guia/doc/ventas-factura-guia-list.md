# Opciones de Menú para Ventas Factura Guía

Este helper define las opciones del menú desplegable en la pantalla de "Ventas Factura Guía".

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `property`: Indica si la opción depende de un permiso específico del usuario.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado del comprobante (`row.situac`, `row.situacfe`) u otras propiedades.
- `factor`: Indica si la opción depende de un factor externo relevante (por ejemplo, si es comprobante de venta estándar).

## Permisos y Factores Especiales

"PROPIEDAD - Eliminar Registro": Permiso necesario para eliminar un comprobante de venta.

## Opciones y Condiciones de Visibilidad

1. **Imprimir**
    - Sin condición, siempre visible.

2. **Anular**
    - `condition`: Solo si el comprobante está en `[EMITIDA, APROBADA, CTA_CTE]`.

3. **Eliminar**
    - `property`: `PERMISOS.eliminarRegistro`
    - `condition`: Solo si el comprobante está `EMITIDA` y `row.situacfe` está en `[null, 0]`.

4. **Enviar a SUNAT**
    - `condition`: Solo si el comprobante está en `CTA_CTE` y `row.situacfe` está en `[null, 0, 2]`.

5. **Acciones (submenu)**
    - `condition`: Solo si el comprobante está en `CTA_CTE` y `row.situacfe != 0`.
    - `submenu`: Enviar correo, Descargar XML, Descargar CDR, Descargar PDF.

6. **Gestión de cobranza**
    - `condition`: Solo si es comprobante de venta (`isComprobanteVenta`).

7. **Estado de cuenta**
    - Sin condición, siempre visible.

8. **Trazabilidad**
    - Sin condición, siempre visible.

9. **Detalle documento**
    - Sin condición, siempre visible.

10. **Documentos Adjuntos**
     - Sin condición, siempre visible.

11. **Seguimiento documento**
     - Sin condición, siempre visible.

## Parámetros
- `row`: Objeto de tipo `VentasFacturaGuiaResponse` que representa el comprobante actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.
- `isComprobanteVenta`: Factor externo que indica si es comprobante de venta estándar.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---
> **Referencia:**
> Archivo fuente: `src/app/modulos/comercial/ventas-factura-guia/helper/crear-opciones-menu-list.ts`
> Modelo: `VentasFacturaGuiaResponse`