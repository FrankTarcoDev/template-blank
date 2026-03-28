# Opciones de Menú para Guía de Remisión

Este helper define las opciones del menú desplegable en la pantalla de "Guía de Remisión".

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `factor`: Indica si la opción depende de un factor externo, como el tipo de documento o estado electrónico.
- `property`: Indica si la opción depende de un permiso específico del usuario.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado de la guía (`row.situac`, `row.situacfe`) u otras propiedades.

## Permisos y Factores Especiales

"PROPIEDAD - Anular Guía de Remisión": Permiso necesario para anular una guía de remisión.

## Opciones y Condiciones de Visibilidad

1. **Imprimir**
   - Sin condición, siempre visible.

2. **Anular**
   - `property`: `PERMISOS.anularGuiaRemision`
   - `condition`: Se muestra si `row.situac` está en `[ANULADA, FACTURADA]`.

3. **Eliminar**
   - `condition`: Se muestra si `row.situac == ANULADA` y `row.situacfe` está en `[null, 0]`.

4. **Enviar a SUNAT**
   - `condition`: Se muestra si `row.situac` está en `[FACTURADA, KARDEX]` y `row.situacfe` está en `[null, 0, 2]`.

5. **Descargar XML**
   - `condition`: Si es guía de remisión, se muestra si `row.situacfe != 0`; si no, si `row.situacfe == 1`.

6. **Descargar CDR**
   - `condition`: Igual que Descargar XML.

7. **Trazabilidad**
   - Sin condición, siempre visible.

8. **Detalle documento**
   - Sin condición, siempre visible.

9. **Documentos Adjuntos**
   - Sin condición, siempre visible.

10. **Seguimiento documento**
    - `condition`: Solo si es guía de remisión (`isGuiaRemision`).

## Parámetros
- `row`: Objeto de tipo `GuiaRemisionResponse` que representa la guía de remisión actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.
- `isGuiaRemision`: Factor externo que indica si es una guía de remisión estándar.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---
> **Referencia:**
> Archivo fuente: `src/app/modulos/comercial/guia-remision/helper/crear-opciones-menu-list.ts`
> Modelo: `GuiaRemisionResponse`