# Opciones de Menú para Documento

Este archivo sirve como modelo para documentar helpers que crean las opciones del menú desplegable en cualquier pantalla del sistema.

## Descripción

Breve descripción del propósito del helper y la pantalla donde se utiliza.

## Tabla maestra
Tabla en la que se registra el documento.

## Atributos de las Opciones

Cada opción del menú puede estar condicionada por los siguientes atributos:

- `factor`: Indica si la opción depende de un factor externo relevante para la lógica de negocio.
- `property`: Indica si la opción depende de un permiso específico del usuario.
- `condition`: Expresión booleana que determina si la opción se muestra, según el estado del registro u otras propiedades.

## Permisos y Factores Especiales

- `PROPIEDAD [NOMBRE]`: Descripción del permiso necesario para realizar la acción.
- `FACTOR [NOMBRE]`: Descripción del factor externo relevante para la opción.

## Opciones y Condiciones de Visibilidad

1. **[Nombre de la opción]**
   - `property`: `[PERMISO]` (si aplica)
   - `factor`: `[FACTOR]` (si aplica)
   - `condition`: [Condición de visibilidad]
   - `action`: [Descripción de la acción o función ejecutada]

2. **[Nombre de la opción]**
   - ...

(Agregar tantas opciones como sea necesario siguiendo este formato)

## Parámetros
- `row`: Objeto de tipo `[NombreDelModelo]` que representa el registro actual.
- `fns`: Conjunto de funciones que se ejecutan al seleccionar cada opción.

## Retorno
Arreglo de opciones de menú (`DropdownOption[]`) con sus condiciones de visibilidad y acciones asociadas.

---

> **Referencia:**
> Archivo fuente: `[ruta/al/helper/crear-opciones-menu-list.ts]`
> Modelo: `[NombreDelModelo]`
