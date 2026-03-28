# Opciones de Menú para Comunicación de Baja y Resumen Diario

Este helper define las opciones del menú desplegable en la pantalla de "Comunicación de Baja y Resumen Diario".

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `condition`: Expresión booleana que determina si la opción se muestra, según si el registro es un resumen diario (`isResumen`) u otras propiedades.

## Opciones y Condiciones de Visibilidad

1. **Imprimir**
   - `condition`: Solo si es un resumen diario (`isResumen`).

2. **Descargar XML**
   - Sin condición, siempre visible.

3. **Descargar CDR**
   - Sin condición, siempre visible.

4. **Ver detalle**
   - Sin condición, siempre visible.

## Parámetros
- `row`: Objeto de tipo `ComunicacionBajaResponse` o `ResumenDiarioResponse` que representa el registro actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.
- `isResumen`: Indica si el registro corresponde a un resumen diario.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---
> **Referencia:**
> Archivo fuente: `src/app/modulos/comercial/consultas/comunicacion-baja-resumen-diario/helper/crear-opciones-menu-list.ts`
> Modelo: `ComunicacionBajaResponse | ResumenDiarioResponse`