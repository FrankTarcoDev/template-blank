import { ButtonProperties, DropdownOption } from "ng-components-tsi";

export const buttonPropertiesNuevoDoc: ButtonProperties = {
  colorOutline: 'azul',
  icon: 'marcar',
  texto: 'Nuevo Doc.'
}

export function crearOpcionesDropdown(
  isDespacho: boolean,
  onGuia: () => void,
  onGuiaOrden: () => void,
  onCanje?: () => void,
  onDevolucion?: () => void
): DropdownOption[] {
  const opciones: DropdownOption[] = [
    {
      icon: 'subir',
      text: isDespacho ? 'Guía despacho (I/S)' : 'Guía interna (I/S)',
      action: onGuia
    },
    {
      icon: 'subir',
      text: isDespacho ? 'Guía despacho por orden de pedido' : 'Ingreso con orden de compra',
      action: onGuiaOrden
    }
  ]

  if (!isDespacho) {
    if (onCanje) {
      opciones.push({
        icon: 'subir',
        text: 'Ingreso por canje',
        action: onCanje
      })
    }
    if (onDevolucion) {
      opciones.push({
        icon: 'subir',
        text: 'Guía interna por devolución',
        action: onDevolucion
      })
    }
  }

  return opciones
}