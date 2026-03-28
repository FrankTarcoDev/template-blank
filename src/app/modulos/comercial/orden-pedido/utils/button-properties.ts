import { ButtonProperties, DropdownOption } from "ng-components-tsi"
import { SesionService } from "core-tsi"
import { FormDataModel } from "../../shared/models/form-data.model"

export const buttonPropertiesExcelEstandar: ButtonProperties = {
  color: 'verde',
  icon: 'excel',
  texto: 'Excel CEN estándar'
}

export const buttonPropertiesExcelExtendido: ButtonProperties = {
  color: 'verde',
  icon: 'excel',
  texto: 'Excel CEN extendido'
}

export function optionsDropdownImportExcel(
  tipo: 'estandar' | 'extendido',
  sesion: SesionService,
  descargar: () => void,
  importar: (file: File, form: FormDataModel) => void
): DropdownOption[] {
  return [
    {
      icon: 'descargar',
      text: `Exportar formato en blanco ${tipo}`,
      action: descargar
    },
    {
      icon: 'subir',
      text: `Importar CEN ${tipo}`,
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