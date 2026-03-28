import { ButtonProperties, DropdownOption } from "ng-components-tsi"
import { SesionService } from "core-tsi"
import { FormDataModel } from "@comercial/shared/models/form-data.model"

export const buttonPropertiesListaPreciosExcel: ButtonProperties = {
  color: 'azul',
  icon: 'lista',
  texto: 'Actualiza lista'
}

export function optionsDropdownListaPreciosExcel(
  sesion: SesionService,
  descargar: () => void,
  importar: (file: File, form: FormDataModel) => void
): DropdownOption[] {
  return [
    {
      icon: 'descargar',
      text: `Exportar lista de precios`,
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

export const buttonPropertiesHerramientasExcel: ButtonProperties = {
  color: 'azul',
  icon: 'lista',
  texto: 'Herramientas'
}

export function optionsDropdownHerramientasExcel(
  descargar: () => void,
  descargarInc: () => void,
): DropdownOption[] {
  return [
    {
      icon: 'descargar',
      text: `Exportar artículos nuevos (no incluidos)`,
      action: descargar
    },
    {
      icon: 'descargar',
      text: `Exportar artículos (incluidos)`,
      action: descargarInc
    },
  ]
}