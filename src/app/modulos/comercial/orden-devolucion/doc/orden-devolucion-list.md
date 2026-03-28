# Opciones de Menú para Orden de Devolución

Este helper define las opciones del menú desplegable en la pantalla de "Orden de Devolución".

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `property`: Indica si la opción depende de un permiso específico del usuario.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado de la orden (`row.situac`, `row.situacda`) u otras propiedades.

## Permisos y Factores Especiales

"PROPIEDAD - Aprobar Orden de Devolución": Permiso necesario para aprobar o desaprobar una orden de devolución.
"PROPIEDAD - Anular Orden de Devolución": Permiso necesario para anular una orden de devolución.
"PROPIEDAD - Cerrar Orden de Devolución": Permiso necesario para cerrar una orden de devolución.

## Opciones y Condiciones de Visibilidad

1. **Imprimir**
   - Sin condición, siempre visible.

2. **Estado de cuenta**
   - Sin condición, siempre visible.

3. **Modificar**
   - `condition`: Solo si la orden está `EMITIDA`.

4. **Visar**
   - `condition`: Solo si la orden está `EMITIDA`.

5. **Aprobar/Desaprobar**
   - `property`: `PERMISOS.aprobarOrdendevolucion`
   - `condition`: Solo si la orden está `VISADA` y en estado `EN_ESPERA`.

6. **Anular**
   - `property`: `PERMISOS.anularOrdenPedido`
   - `condition`: Solo si la orden está en `[EMITIDA, VISADA]`.

7. **Cerrar documento**
   - `property`: `PERMISOS.cerrarOrdenPedido`
   - `condition`: Solo si la orden está en `[EMITIDA, VISADA, PARCIAL]`.

8. **Detalle de interlocutor comercial**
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
- `row`: Objeto de tipo `OrdenDevolucionResponse` que representa la orden de devolución actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---
> **Referencia:**
> Archivo fuente: `src/app/modulos/comercial/orden-devolucion/helper/crear-opciones-menu-list.ts`
> Modelo: `OrdenDevolucionResponse`