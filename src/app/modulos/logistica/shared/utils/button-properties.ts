import { ButtonProperties, DropdownOption } from "ng-components-tsi"

export const buttonDocPadreLogistica: ButtonProperties = {
  color: 'negro',
  icon: 'buscar',
  texto: 'Doc. Padre'
}

export function optionsDropdownDocPadreLogistica(openDocPadre: (doc: number) => void): DropdownOption[] {
  return [
    {
      text: 'Req. Nacional',
      action: () => openDocPadre(125)
    },
    {
      text: 'Req. Importación',
      action: () => openDocPadre(126)
    }
  ]
}