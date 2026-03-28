# Opciones de Menú para Mantenimiento de Comisiones Mensuales por Vendedor

Este helper define las opciones del menú desplegable en la pantalla de "Mantenimiento de Comisiones Mensuales por Vendedor".

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `condition`: Expresión booleana que determina si la opción se muestra, según el estado del registro u otras propiedades.

## Opciones y Condiciones de Visibilidad

1. **Imprimir**
   - Sin condición, siempre visible.

2. **Cambiar vendedor**
   - Sin condición, siempre visible.

3. **Trazabilidad**
   - Sin condición, siempre visible.

4. **Detalle documento**
   - Sin condición, siempre visible.

## Parámetros
- `row`: Objeto de tipo `ComisionesMensualesVendedorResponse` que representa el registro actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---
> **Referencia:**
> Archivo fuente: `src/app/modulos/comercial/comisiones/mantenimiento/helper/crear-opciones-menu-list.ts`
> Modelo: `ComisionesMensualesVendedorResponse`