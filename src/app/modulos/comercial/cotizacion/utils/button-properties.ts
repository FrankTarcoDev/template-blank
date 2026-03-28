import { ButtonProperties, DropdownOption } from "ng-components-tsi"
import { FormDataModel } from "../../shared/models/form-data.model"

export const buttonPropertiesExcelRegister: ButtonProperties = {
  color: 'verde',
  icon: 'excel',
  texto: 'Excel - Formato detalle'
}

export function optionsDropdownImportDetails(
  descargar: () => void,
  importar: (file: File, form: FormDataModel) => void
): DropdownOption[] {
  return [
    {
      icon: 'descargar',
      text: `Exportar formato en blanco`,
      action: descargar
    },
    {
      icon: 'subir',
      text: `Importar detalle`,
      upload: true,
      accept: '.xlsx',
      fileAction: (file: File) => {
        const form: FormDataModel = {
          file,
          nombrearchivo: file.name
        }
        importar(file, form)
      }
    }
  ]
}