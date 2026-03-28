
# Opciones de Menú para Documento: Registro de Compras

Este archivo documenta el helper que crea las opciones del menú desplegable en la pantalla de Registro de Compras.

## Descripción
Helper para opciones de menú contextual en la pantalla de Registro de Compras.

## Tabla maestra
COMPR010

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `property`: Indica si la opción depende de un permiso específico del usuario.
- `factor`: No aplica en este helper.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado del registro u otras propiedades.

## Permisos y Factores Especiales

- `PROPIEDAD 54 - Descontabilizar asiento`: Permiso necesario para realizar la acción de descontabilizar un asiento. Este permiso es crucial para garantizar que solo los usuarios autorizados puedan modificar asientos contabilizados.

## Opciones y Condiciones de Visibilidad

1. **Descontabilizar**
   - `property`: `PERMISOS.descontabilizarAsiento`
   - `condition`: `row.situac == SITUACIONES.CONTABILIZADO && !row.doccaja`
   - `action`: Ejecuta `fns.descontabilizar(row)`

2. **Contabilizar**
   - `property`: `PERMISOS.contabilizarAsiento`
   - `condition`: `asientoModificable.includes(row.situac) && !row.doccaja`
   - `action`: Ejecuta `fns.contabilizar(row)`

3. **Modificar**
   - `condition`: `asientoModificable.includes(row.situac) && !row.doccaja`
   - `action`: Ejecuta `fns.modificar(row)`

4. **Anular**
   - `condition`: `asientoModificable.includes(row.situac) && !row.doccaja`
   - `action`: Ejecuta `fns.anular(row)`

5. **Imprimir asiento contabilizado**
   - `condition`: `row.situac == SITUACIONES.CONTABILIZADO`
   - `action`: Ejecuta `fns.imprimirContabilizado(row)`

6. **Imprimir caja chica/rendición**
   - `condition`: `row.situac != SITUACIONES.ANULADO && row.doccaja > 0`
   - `action`: Ejecuta `fns.imprimirCajaRendicion(row)`

7. **Ver detalle de documento**
   - `action`: Ejecuta `fns.detalleDocumento(row)`

8. **Ver auditoría**
   - `action`: Ejecuta `fns.auditoria(row)`

9. **Documentos adjuntos**
   - `action`: Ejecuta `fns.adjuntos(row)`

## Parámetros
- `row`: Objeto de tipo `RegistroComprasResponse` que representa el registro actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---

> **Referencia:**
> Archivo fuente: `src/app/modulos/contabilidad/registro-compras/helper/crear-opciones-menu-list.ts`
> Modelo: `RegistroComprasResponse`