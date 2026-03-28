# Registro de Toma de Inventario: Guía para Usuarios y Detalle Técnico

Esta guía explica cómo funciona la pantalla de registro de una Toma de Inventario, diferenciando entre Toma de Inventario Apertura y Mensual. El flujo y la lógica son distintos a otros documentos logísticos, ya que no se usan factores ni herencia de documentos padre.

## ¿Qué puedes hacer en la pantalla de Registro de Toma de Inventario?

- Crear una nueva toma de inventario de apertura o mensual, o modificar una existente.
- Importar ítems; no es posible agregar ítems uno por uno manualmente buscando en el sistema.
- Calcular totales y diferencias, y actualizar información relevante según el tipo de toma.
- Guardar, imprimir, exportar o reutilizar tomas previas.
- Enviar la toma de inventario al kardex.

---
## Tipos de Toma de Inventario

### Toma de Inventario Apertura
- Permite registrar el inventario inicial de un almacén.
- Los ítems solo pueden ser importados.
- El usuario puede eliminar ítems antes de guardar.
- Al guardar, se puede imprimir y enviar la toma al kardex.

### Toma de Inventario Mensual
- Permite registrar el inventario mensual y calcular diferencias respecto al inventario anterior.
- Los ítems solo pueden ser importados.
- El usuario puede eliminar ítems antes de guardar.
- Al guardar, se puede imprimir y enviar la toma al kardex.
- La grilla muestra columnas adicionales para diferencias y totales, según la configuración de la sesión.

---
## Estructura Detallada

### Importación y Exportación de Ítems
- Puedes importar ítems desde un archivo Excel usando el botón correspondiente.
- Puedes exportar el formato de importación para facilitar la carga de datos.
- La importación valida los datos y muestra mensajes de éxito o error.

### Eliminación de Ítems
- Puedes eliminar ítems importados en la grilla.
- Puedes eliminar el detalle completo o ítems individuales.

### Validación
- La validación revisa campos obligatorios y reglas de negocio antes de guardar o calcular.
- Se adapta a los datos importados y configuraciones del usuario.

### Envío a Kardex
- Una vez registrada la toma de inventario, puedes enviarla al kardex para actualizar el stock oficial.

### Impresión
- Puedes imprimir la toma de inventario en PDF desde las opciones disponibles.

## Formulario utilizado

- `frmTomaInventario` (para los ítems de la toma de inventario)

---
**Referencias Técnicas:**
- Componente de registro: [`features/register-toma-inventario/register-toma-inventario.component.ts`](features/register-toma-inventario/register-toma-inventario.component.ts)
- Template: [`features/register-toma-inventario/register-toma-inventario.component.html`](features/register-toma-inventario/register-toma-inventario.component.html)
- Configuración de inputs: [`utils/form-registro.ts`](utils/form-registro.ts)
- Cabecera: [`../../shared/ui/cabecera-documento-logistica/cabecera-documento-logistica.component.ts`](../../shared/ui/cabecera-documento-logistica/cabecera-documento-logistica.component.ts)
- Configuración inputs cabecera: [`../../shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica.ts`](../../shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica.ts)
- Configuración general: [`../../shared/ui/cabecera-documento-logistica/utils/configuracion-logistica.ts`](../../shared/ui/cabecera-documento-logistica/utils/configuracion-logistica.ts)