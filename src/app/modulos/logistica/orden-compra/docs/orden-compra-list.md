# Opciones del Menú en Orden de Compra (Guía para Usuarios)

En la pantalla de Orden de Compra, encontrarás un menú con varias opciones. Aquí te explicamos para qué sirve cada una y cuándo la puedes usar:

1. **Imprimir**
   - Siempre disponible. Permite generar una copia impresa de la orden. Si la orden está en estado "Visada", "Parcialmente Atendida" o "Atendida Completamente", podrás elegir entre imprimir normal o imprimir saldos.

2. **Modificar**
   - Solo aparece si la orden está en estado "Emitida". Permite hacer cambios antes de que avance en el proceso.

3. **Visar**
   - Solo aparece si la orden está en estado "Emitida". Permite validar la orden.

4. **Aprobar**
   - Solo aparece si la orden está en estado "Visada" y aún no ha sido aprobada. Esta opción solo está disponible para usuarios con el permiso "108 - Aprobar orden de compra".

5. **Anular**
   - Solo aparece si la orden está en estado "Emitida", "Visada" o "Atendida Completamente". Permite cancelar la orden si ya no es necesaria.

6. **Cerrar documento**
   - Solo aparece si la orden está en estado "Emitida", "Visada" o "Parcialmente Atendida". Esta opción solo está disponible para usuarios con el permiso "115 - Cerrar orden de compra" y permite finalizar el proceso de la orden.
   
7. **Enviar correo**
   - Siempre disponible. Permite enviar la orden por correo electrónico.

8. **Trazabilidad**
   - Siempre disponible. Permite ver el historial y seguimiento de la orden.

9. **Detalle documento**
   - Siempre disponible. Muestra información detallada de la orden.

10. **Documentos Adjuntos**
    - Siempre disponible. Permite ver o agregar archivos relacionados a la orden.


## Formulario utilizado

- `frmConsultaOrdenesCompra`

---
**Referencias Técnicas:**
- Componente de menú: [`src/app/modulos/logistica/orden-compra/helper/crear-opciones-menu-list.ts`](src/app/modulos/logistica/orden-compra/helper/crear-opciones-menu-list.ts)
- Componentes: `DataOrdenCompraComponent`, `ListOrdenCompraComponent`
