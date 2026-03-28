
# Opciones del Menú en Toma de Inventario (Guía para Usuarios)

En la pantalla de Toma de Inventario, encontrarás un menú con varias opciones. Aquí te explicamos para qué sirve cada una y cuándo la puedes usar:

1. **Imprimir**
   - Siempre disponible. Permite generar una copia impresa de la toma de inventario. Si la toma es mensual, podrás elegir entre imprimir normal o imprimir solo las diferencias.

2. **Exportar Excel**
   - Siempre disponible. Permite exportar la toma de inventario a un archivo Excel.

3. **Modificar**
   - Solo aparece si la toma está en estado "Emitida" o "Kardex". Permite hacer cambios antes de que avance en el proceso.

4. **Anular**
   - Solo aparece si la toma está en estado "Emitida" o "Kardex". Permite cancelar la toma si ya no es necesaria.

5. **Enviar al Kardex**
   - Solo aparece si la toma está en estado "Kardex" o "Anulada". Permite enviar la información al Kardex.

6. **Trazabilidad**
   - Siempre disponible. Permite ver el historial y seguimiento de la toma de inventario.

7. **Detalle documento**
   - Siempre disponible. Muestra información detallada de la toma de inventario.

8. **Documentos Adjuntos**
   - Siempre disponible. Permite ver o agregar archivos relacionados a la toma de inventario.


## Formulario utilizado

- `frmConsultaTomaInventario`

---
**Referencias Técnicas:**
- Componente de menú: [`src/app/modulos/logistica/toma-inventario/helper/crear-opciones-menu-list.ts`](src/app/modulos/logistica/toma-inventario/helper/crear-opciones-menu-list.ts)
- Componentes: `DataTomaInventarioComponent`, `ListTomaInventarioComponent`
