# Registro de Guía Interna: Guía para Usuarios y Detalle Técnico

Esta guía explica de manera sencilla cómo funciona la pantalla de registro de una Guía Interna, considerando que puedes registrar diferentes tipos de guía interna (general, con OC, ingreso canje, devolución, servicios, entre otros). Cada tipo de guía tiene su propia configuración, lógica y herencia de documentos.

## ¿Qué puedes hacer en la pantalla de Registro de Guía Interna?

- Crear una nueva guía interna de cualquier tipo disponible en el sistema o modificar una existente.
- Agregar, editar o eliminar productos, cantidades y datos específicos según el tipo de guía.
- Asociar documentos relacionados (por ejemplo, órdenes de pedido, guías de ingreso, guías de salida, órdenes de producción, comprobantes de venta, documentos de canje, entre otros).
- Calcular totales, diferencias, costos y actualizar información relevante según la configuración de cada tipo de guía.
- Guardar, imprimir o reutilizar guías previas.

---
## Factores del Sistema que afectan la Guía Interna

El sistema puede tener configuraciones (factores) que modifican el comportamiento del registro de guías internas. Estos factores se asignan al inicializar el componente y pueden depender de usuario, empresa, contexto y tipo de guía. Algunos ejemplos relevantes:

- **Decimales para cantidades**
    - 220 - DECIMALES PARA LOGISTICA / ENTERO
    - Determinan cuántos decimales puedes ingresar en las cantidades de los productos.
- **Impresión automática**
    - 350 - ENVÍO DIRECTO A IMPRESIÓN
    - Si está activo, la guía interna se imprime automáticamente al guardar.
- **IGV Venta**
	- 1 - I.G.V VENTA
	- Valor de IGV aplicado a la orden.
- **Modificar ítems de documento padre**
    - 434 - PERMITE MODIFICAR ÍTEMS DE DOCUMENTO PADRE EN PROCESO LOGÍSTICO
    - Permite modificar ítems heredados de un documento padre (ej. órdenes de pedido, guías de ingreso/salida, órdenes de producción, comprobantes de venta, documentos de canje, etc).
- **Configuraciones específicas por tipo de guía**
    - Cada tipo de guía puede tener factores adicionales, como almacenes por defecto, validaciones de destino, reglas de canje, control de stock, entre otros.

> **Nota:** Estos factores son configurados por el área de sistemas y pueden variar según la empresa y el tipo de guía interna. Si tienes dudas sobre alguna restricción o comportamiento, consulta con tu administrador.

---
## Tipos de Guía Interna y Documentos a Heredar

A continuación se detallan los principales tipos de guía interna que puedes registrar y los documentos que pueden heredar:

### Guía Interna (general)
- Hereda: Factura, Boleta, Guía Remisión, Guía Interna, Guía Interna Producción, Pedido Materiales
- Lógica: Herencia flexible, permite seleccionar entre varios documentos origen según motivo y configuración.

### Guía Interna con OC
- Hereda: Orden de Compra
- Lógica: Solo permite heredar una OC, con integración automática de datos relevantes.

### Guía Interna Ingreso Canje
- Hereda: Guía Remisión
- Lógica: Solo permite heredar una guía remisión, con validaciones específicas para canje.

### Guía Interna por Devolución
- Hereda: Factura, Boleta, Nota Crédito, Orden Devolución, Pedido Materiales
- Lógica: Herencia flexible, permite seleccionar entre varios documentos origen según motivo y configuración.

### Guía Interna por Servicios
- Hereda: Orden de Compra, Factura
- Lógica: Solo permite heredar una OC o Factura, con integración de datos de proveedor y documentos relacionados.

---
## Estructura y Lógica Detallada

### Impresión automática
- Si el factor de impresión automática está activo y la operación de guardado es exitosa, se imprime automáticamente la guía interna. El tipo de impresión puede variar según motivo, tipo de documento y configuración.

### Decimales en la grilla
- Los decimales para cantidad y precio se obtienen de los factores configurados en la sesión y se usan para formatear los datos en la UI.

### Validación
- La validación revisa campos obligatorios y reglas de negocio antes de guardar o calcular. Se adapta a los datos heredados, motivos y configuraciones del usuario.

## Formulario utilizado

- `frmGuiaInterna` (para los ítems de la guía interna)

---
**Referencias Técnicas:**
- Componente de registro: [`features/register-guia-interna/register-guia-interna.component.ts`](features/register-guia-interna/register-guia-interna.component.ts)
- Template: [`features/register-guia-interna/register-guia-interna.component.html`](features/register-guia-interna/register-guia-interna.component.html)
- Configuración de inputs: [`utils/form-registro.ts`](utils/form-registro.ts)
- Cabecera: [`../../shared/ui/cabecera-documento-logistica/cabecera-documento-logistica.component.ts`](../../shared/ui/cabecera-documento-logistica/cabecera-documento-logistica.component.ts)
- Configuración inputs cabecera: [`../../shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica.ts`](../../shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica.ts)
- Configuración general: [`../../shared/ui/cabecera-documento-logistica/utils/configuracion-logistica.ts`](../../shared/ui/cabecera-documento-logistica/utils/configuracion-logistica.ts)