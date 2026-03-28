import { ButtonProperties, DropdownOption } from "ng-components-tsi"

export const buttonDocPadreComercial: ButtonProperties = {
  color: 'negro',
  icon: 'buscar',
  texto: 'Doc. Padre'
}
export const buttonDocRelacion: ButtonProperties = {
  color: 'negro',
  icon: 'buscar',
  texto: 'Documentos relación'
}

export function optionsDropdownDocPadreComercial(openDocPadre: (tipdoc: number) => void): DropdownOption[] {
  return [
    {
      text: 'Factura',
      action: () => openDocPadre(1)
    },
    {
      text: 'Boleta',
      action: () => openDocPadre(3)
    }
  ]
}
export function optionsDropdownDocRelacion(openDocPadre: (tipdoc: number) => void): DropdownOption[] {
  return [
    {
      text: 'Guía de remisión',
      action: () => openDocPadre(102)
    },
    {
      text: 'Orden de pedido',
      action: () => openDocPadre(101)
    }
  ]
}