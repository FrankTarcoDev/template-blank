# Registro de Guía de Despacho: Guía para Usuarios y Detalle Técnico

Esta guía explica de manera sencilla cómo funciona la pantalla de registro de una Guía de Despacho, considerando los dos tipos principales que puedes registrar: Guía de Despacho General y Guía de Despacho OP. Cada tipo tiene su propia configuración, lógica y herencia de documentos.

## ¿Qué puedes hacer en la pantalla de Registro de Guía de Despacho?

- Crear una nueva guía de despacho de cualquiera de los dos tipos disponibles en el sistema o modificar una existente.
- Agregar, editar o eliminar productos, cantidades y datos específicos según el tipo de guía.
- Asociar documentos relacionados (por ejemplo, órdenes de pedido, guías internas, comprobantes de venta, documentos de devolución, entre otros).
- Calcular totales, diferencias, costos y actualizar información relevante según la configuración de cada tipo de guía.
- Guardar, imprimir o reutilizar guías previas.

---
## Factores del Sistema que afectan la Guía de Despacho

El sistema puede tener configuraciones (factores) que modifican el comportamiento del registro de guías de despacho. Estos factores se asignan al inicializar el componente y pueden depender de usuario, empresa, contexto y tipo de guía. Algunos ejemplos relevantes:

- **Decimales para cantidades**
    - 220 - DECIMALES PARA LOGISTICA / ENTERO
    - Determinan cuántos decimales puedes ingresar en las cantidades de los productos.
- **Impresión automática**
    - 350 - ENVÍO DIRECTO A IMPRESIÓN
    - Si está activo, la guía de despacho se imprime automáticamente al guardar.
- **IGV Venta**
    - 1 - I.G.V VENTA
    - Valor de IGV aplicado a la orden.
- **Modificar ítems de documento padre**
    - 434 - PERMITE MODIFICAR ÍTEMS DE DOCUMENTO PADRE EN PROCESO LOGÍSTICO
    - Permite modificar ítems heredados de un documento padre (ej. órdenes de pedido, guías internas, comprobantes de venta, documentos de devolución, etc).
- **Configuraciones específicas por tipo de guía**
    - Cada tipo de guía puede tener factores adicionales, como almacenes por defecto, validaciones de destino, reglas de devolución, control de stock, entre otros.

> **Nota:** Estos factores son configurados por el área de sistemas y pueden variar según la empresa y el tipo de guía de despacho. Si tienes dudas sobre alguna restricción o comportamiento, consulta con tu administrador.

---
## Tipos de Guía de Despacho y Documentos a Heredar

A continuación se detallan los principales tipos de guía de despacho que puedes registrar y los documentos que pueden heredar:

### Guía de Despacho (general)
- Hereda: Orden de Pedido
- Lógica: Solo permite heredar una Orden de Pedido. La integración de datos es directa y depende de la configuración y motivo.

### Guía de Despacho OP
- Hereda: Orden de Pedido
- Lógica: Solo permite heredar una Orden de Pedido. La integración de datos es directa y depende de la configuración y motivo.

---
## Estructura y Lógica Detallada

### Impresión automática
- Si el factor de impresión automática está activo y la operación de guardado es exitosa, se imprime automáticamente la guía de despacho. El tipo de impresión puede variar según motivo, tipo de documento y configuración.

### Decimales en la grilla
- Los decimales para cantidad y precio se obtienen de los factores configurados en la sesión y se usan para formatear los datos en la UI.

### Validación
- La validación revisa campos obligatorios y reglas de negocio antes de guardar o calcular. Se adapta a los datos heredados, motivos y configuraciones del usuario.

## Formulario utilizado

- `frmGuiaDespacho` (para los ítems de la guía de despacho)

---
**Referencias Técnicas:**
- Componente de registro: [`features/register-guia-despacho/register-guia-despacho.component.ts`](features/register-guia-despacho/register-guia-despacho.component.ts)
- Template: [`features/register-guia-despacho/register-guia-despacho.component.html`](features/register-guia-despacho/register-guia-despacho.component.html)
- Configuración de inputs: [`utils/form-registro.ts`](utils/form-registro.ts)
- Cabecera: [`../../shared/ui/cabecera-documento-logistica/cabecera-documento-logistica.component.ts`](../../shared/ui/cabecera-documento-logistica/cabecera-documento-logistica.component.ts)
- Configuración inputs cabecera: [`../../shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica.ts`](../../shared/ui/cabecera-documento-logistica/utils/input-config-documentos-cab-logistica.ts)
- Configuración general: [`../../shared/ui/cabecera-documento-logistica/utils/configuracion-logistica.ts`](../../shared/ui/cabecera-documento-logistica/utils/configuracion-logistica.ts)