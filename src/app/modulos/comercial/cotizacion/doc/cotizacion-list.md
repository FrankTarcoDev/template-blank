# Opciones de Menú para Cotización

Este helper define las opciones del menú desplegable en la pantalla de "Cotización".

## Tabla maestra
Cabecera: DOCUMENTOS_CAB

Detalle: DOCUMENTOS_DET

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `factor`: Indica si la opción depende de un factor externo, como la habilitación de impresión especial.
- `property`: Indica si la opción depende de un permiso específico del usuario.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado de la cotización (`row.situac`) u otras propiedades.

## Permisos y Factores Especiales

- `PROPIEDAD - Anular Cotización`: Permiso necesario para realizar la acción de anular una cotización. Este permiso es crucial para garantizar que solo los usuarios autorizados puedan anular cotizaciones.
- `FACTOR - Impresión Especial`: Factor que indica si está habilitada la impresión especial. Este factor es importante para determinar la disponibilidad del submenú de impresión.

## Opciones y Condiciones de Visibilidad

1. **Imprimir (con submenú)**
   - `factor`: `factorImpresion`
   - `submenu`: Permite imprimir normal o con margen de utilidad.

2. **Imprimir**
   - `condition`: Se muestra si `!factorImpresion`.

3. **Descargar**
   - Sin condición, siempre visible.

4. **Modificar**
   - `condition`: Se muestra solo si `row.situac == SITUACIONES.EMITIDA` (cotización emitida).

5. **Visar**
   - `condition`: Se muestra solo si `row.situac == SITUACIONES.EMITIDA` (cotización emitida).

6. **Aprobada por cliente**
   - `condition`: Se muestra solo si `row.situac == SITUACIONES.VISADA` (cotización visada).

7. **Perdida**
   - `condition`: Se muestra solo si `row.situac == SITUACIONES.VISADA` (cotización visada).

8. **Anular**
   - `property`: `PERMISOS.anularCotizacion`
   - `condition`: Se muestra si `row.situac` está en `[SITUACIONES.EMITIDA, SITUACIONES.VISADA, SITUACIONES.APROBADA]`.

9. **Enviar por correo**
   - `condition`: Se muestra si `row.situac` está en `[SITUACIONES.VISADA, SITUACIONES.APROBADA]`.

10. **Trazabilidad**
    - Sin condición, siempre visible.

11. **Detalle documento**
    - Sin condición, siempre visible.

12. **Documentos Adjuntos**
    - Sin condición, siempre visible.

13. **Seguimiento documento**
    - Sin condición, siempre visible.

## Parámetros
- `row`: Objeto de tipo `CotizacionResponse` que representa la cotización actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.
- `factorImpresion`: Factor externo que habilita el submenú de impresión.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---
> **Referencia:**
> Archivo fuente: `src/app/modulos/comercial/cotizacion/helper/crear-opciones-menu-list.ts`
> Modelo: `CotizacionResponse`