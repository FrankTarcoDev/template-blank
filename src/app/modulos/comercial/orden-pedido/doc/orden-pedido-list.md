# Opciones de Menú para Orden de Pedido

Este helper define las opciones del menú desplegable en la pantalla de "Orden de Pedido".

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `factor`: Indica si la opción depende de un factor externo, como la validación especial para impresión o materiales.
- `property`: Indica si la opción depende de un permiso específico del usuario.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado de la orden (`row.situac`, `row.situacda`) u otras propiedades.

## Permisos y Factores Especiales

"PROPIEDAD - Aprobar Orden de Pedido": Permiso necesario para aprobar o desaprobar una orden de pedido.
"PROPIEDAD - Anular Orden de Pedido": Permiso necesario para anular una orden de pedido.
"PROPIEDAD - Cerrar Orden de Pedido": Permiso necesario para cerrar una orden de pedido.
"FACTOR - Validación de impresión/materiales": Factor que habilita opciones de impresión especial o borrador con materiales.

## Opciones y Condiciones de Visibilidad

1. **Imprimir (con submenú)**
   - `factor`: `factorValida` o `isOrdenPedido`
   - `submenu`: Permite imprimir normal, imprimir saldos, borrador con materiales, imprimir con margen de utilidad.
   - Cada subopción puede tener su propia condición:
     - Imprimir saldos: `row.situac` en `[VISADA, PARCIAL, COMPLETA]`
     - Borrador con materiales: `!isOrdenPedido`
     - Imprimir con margen de utilidad: `factorValida`

2. **Imprimir**
   - Si no hay subopciones, solo muestra "Imprimir".

3. **Descargar**
   - Sin condición, siempre visible.

4. **Estado de cuenta**
   - Sin condición, siempre visible.

5. **Modificar**
   - `condition`: Solo si la orden está `EMITIDA`.

6. **Visar**
   - `condition`: Solo si la orden está `EMITIDA`.

7. **Aprobar/Desaprobar**
   - `property`: `PERMISOS.aprobarOrdenpedido`
   - `condition`: Solo si la orden está `VISADA` y en estado `EN_ESPERA`.

8. **Anular**
   - `property`: `PERMISOS.anularOrdenPedido`
   - `condition`: Solo si la orden está en `[EMITIDA, VISADA]`.

9. **Cerrar documento**
   - `property`: `PERMISOS.cerrarOrdenPedido`
   - `condition`: Solo si la orden está en `[EMITIDA, VISADA, PARCIAL]`.

10. **Detalle de interlocutor comercial**
    - Sin condición, siempre visible.

11. **Trazabilidad**
    - Sin condición, siempre visible.

12. **Detalle documento**
    - Sin condición, siempre visible.

13. **Documentos Adjuntos**
    - Sin condición, siempre visible.

14. **Seguimiento documento**
    - Sin condición, siempre visible.

## Parámetros
- `row`: Objeto de tipo `OrdenPedidoResponse` que representa la orden de pedido actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.
- `factorValida`: Factor externo que habilita opciones de impresión especial.
- `isOrdenPedido`: Indica si es una orden de pedido estándar.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---
> **Referencia:**
> Archivo fuente: `src/app/modulos/comercial/orden-pedido/helper/crear-opciones-menu-list.ts`
> Modelo: `OrdenPedidoResponse`