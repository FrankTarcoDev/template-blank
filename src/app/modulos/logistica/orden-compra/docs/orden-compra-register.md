# Registro de Orden de Compra: Guía para Usuarios y Detalle Técnico

Esta guía explica de manera sencilla cómo funciona la pantalla de registro de una Orden de Compra, qué configuraciones del sistema pueden influir en su comportamiento y detalla los factores técnicos relevantes.

## ¿Qué puedes hacer en la pantalla de Registro de Orden de Compra?

- Crear una nueva orden de compra o modificar una existente.
- Agregar, editar o eliminar productos y servicios a la orden.
- Asociar documentos relacionados (por ejemplo, requerimientos de compra).
- Calcular totales y aplicar descuentos.
- Guardar, imprimir o reutilizar órdenes previas.

---
## Factores del Sistema que afectan la Orden de Compra

El sistema puede tener configuraciones (factores) que modifican el comportamiento del registro de órdenes de compra. Estos factores se asignan al inicializar el componente y pueden depender de usuario, empresa o contexto. Algunos ejemplos relevantes:

- **Decimales para cantidades y precios**
	- 220 - DECIMALES PARA LOGISTICA / ENTERO
	- 220 - DECIMALES PARA LOGISTICA / DECIMAL
	- Determinan cuántos decimales puedes ingresar en cantidades y precios de los productos.
- **Impresión automática**
	- 350 - ENVÍO DIRECTO A IMPRESIÓN
	- Si está activo, la orden se imprime automáticamente al guardar.
- **Referencia contable**
	- 458 - HABILITAR REFERENCIA CONTABLE
	- Si requiere referencia contable para completar la orden.
- **IGV Venta**
	- 1 - I.G.V VENTA
	- Valor de IGV aplicado a la orden.
- **Modificar ítems de documento padre**
	- 434 - PERMITE MODIFICAR ÍTEMS DE DOCUMENTO PADRE EN PROCESO LOGÍSTICO
	- Permite modificar ítems heredados de un documento padre (ej. requerimiento de compra).

> **Nota:** Estos factores son configurados por el área de sistemas y pueden variar según la empresa. Si tienes dudas sobre alguna restricción o comportamiento, consulta con tu administrador.

---
## Estructura y Lógica Detallada

### Doc Padre
- La orden de compra puede heredar datos de un Requerimiento de Compra, según el motivo y configuración. El usuario selecciona el documento padre en un modal, y los datos relevantes (proveedor, detalles, referencias) se integran automáticamente. Los ítems heredados pueden ser editables o no, según el factor correspondiente.

### Impresión automática
- Si el factor de impresión automática está activo y la operación de guardado es exitosa, se imprime automáticamente la orden de compra. El tipo de impresión puede variar según motivo, tipo de documento y configuración.

### Decimales en la grilla
- Los decimales para cantidad y precio se obtienen de los factores configurados en la sesión. Estos valores se usan para formatear los datos en la UI.

### Validación
- La validación revisa campos obligatorios y reglas de negocio antes de guardar o calcular. Se adapta a los datos       heredados, motivos y configuraciones del usuario.

## Formulario utilizado

- `frmOrdenCompra` (para los ítems de la orden)

---
**Referencias Técnicas:**
- Componente de registro: [`features/register-orden-compra/register-orden-compra.component.ts`](features/register-orden-compra/register-orden-compra.component.ts)
- Template: [`features/register-orden-compra/register-orden-compra.component.html`](features/register-orden-compra/register-orden-compra.component.html)
- Configuración de inputs: [`utils/form-registro.ts`](utils/form-registro.ts)
- Cabecera: [`../../shared/ui/cabecera-documento-logistica/cabecera-documento-logistica.component.ts`](../../shared/ui/cabecera-documento-logistica/cabecera-documento-logistica.component.ts)
- Configuración inputs cabecera: [`../../shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica.ts`](../../shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica.ts)
- Configuración general: [`../../shared/ui/cabecera-documento-logistica/utils/configuracion-logistica.ts`](../../shared/ui/cabecera-documento-logistica/utils/configuracion-logistica.ts)