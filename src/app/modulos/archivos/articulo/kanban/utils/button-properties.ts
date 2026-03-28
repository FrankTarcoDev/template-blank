import { ButtonProperties, DropdownOption } from "ng-components-tsi"
import { SesionService } from "core-tsi"
import { FormDataModel } from "@comercial/shared/models/form-data.model"

export const buttonPropertiesKanbanExcel: ButtonProperties = {
  color: 'verde',
  icon: 'lista',
  texto: 'Actualiza detalle'
}

export function optionsDropdownKanbanExcel(
  sesion: SesionService,
  descargarBlanco: () => void,
  descargar: () => void,
  importar: (file: File, form: FormDataModel) => void
): DropdownOption[] {
  return [
    {
      icon: 'descargar',
      text: `Exportar detalle en blanco`,
      action: descargarBlanco
    },
    {
      icon: 'descargar',
      text: `Exportar detalle`,
      action: descargar
    },
    {
      icon: 'subir',
      text: `Importar`,
      upload: true,
      accept: '.xlsx',
      fileAction: (file: File) => {
        const form: FormDataModel = {
          file,
          razonc: sesion.getSession().empresa,
          ruc: sesion.getSession().ruc,
          nombrearchivo: file.name
        }
        importar(file, form)
      }
    }
  ]
}