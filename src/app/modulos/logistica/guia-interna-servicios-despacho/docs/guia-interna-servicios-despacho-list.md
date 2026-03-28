# Opciones del Menú en Guía Interna de Servicios/Despacho (Guía para Usuarios) - V2

En la pantalla de Guía Interna de Servicios/Despacho, encontrarás un menú con varias opciones. Aquí te explicamos para qué sirve cada una y cuándo la puedes usar:

1. **Imprimir A4**
   - Siempre disponible. Permite generar una copia impresa en formato A4 de la guía.

2. **Imprimir etiquetas**
   - Solo aparece si la guía ya fue enviada al kardex. Permite imprimir las etiquetas correspondientes a la guía.

3. **Anular**
   - Solo aparece si la guía está en estado "Emitida" o "Enviada al kardex". También está disponible si es una guía interna de servicios y está en estado "Aprobada". Permite cancelar la guía si ya no es necesaria.

4. **Aprobar**
   - Solo aparece si la guía está en estado "Emitida" y corresponde a una guía interna de servicios. Esta opción solo está disponible para usuarios con el permiso "124 - Enviar kardex en guías internas" y permite aprobar la guía para continuar el proceso.

5. **Enviar correo**
   - Solo aparece si es una guía interna de servicios. Permite enviar la guía por correo electrónico.

6. **Enviar al kardex**
   - Solo aparece si la guía está en estado "Emitida" y corresponde a una guía de despacho (no de servicios). Esta opción solo está disponible para usuarios con el permiso "124 - Enviar kardex en guías internas" y permite enviar la guía al kardex para su registro.

7. **Actualización manual de costos**
   - Siempre disponible. Permite actualizar manualmente los costos asociados a la guía.

8. **Trazabilidad**
   - Siempre disponible. Permite ver el historial y seguimiento de la guía.

9. **Detalle documento**
   - Siempre disponible. Muestra información detallada de la guía.

10. **Documentos Adjuntos**
    - Siempre disponible. Permite ver o agregar archivos relacionados a la guía.

## Formulario utilizado

- `frmConsultaGuiasInternas`

---
**Referencias Técnicas:**
- Componente de menú: [`src/app/modulos/logistica/guia-interna-servicios-despacho/helper/crear-opciones-menu-list.ts`](src/app/modulos/logistica/guia-interna-servicios-despacho/helper/crear-opciones-menu-list.ts)
- Componentes: `DataGuiaInternaServiciosDespachoComponent`, `ListGuiaInternaServiciosDespachoComponent`
