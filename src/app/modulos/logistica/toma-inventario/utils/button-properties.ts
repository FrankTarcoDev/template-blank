import { FormDataModel } from "@comercial/shared/models/form-data.model"
import { ButtonProperties, DropdownOption } from "ng-components-tsi"

export const buttonPropertiesExportImportExcel: ButtonProperties = {
  color: 'verde',
  icon: 'excel',
  texto: 'Excel'
}

export function optionsDropdownExportImport(
  isUpdate: boolean,
  haveNumint: boolean,
  descargarBlanco: () => void,
  descargarDetalle: () => void,
  importar: (file: File) => void
): DropdownOption[] {
  return [
    {
      icon: 'descargar',
      text: `Exportar formato en blanco`,
      condition: !isUpdate,
      action: descargarBlanco
    },
    {
      icon: 'descargar',
      text: `Exportar detalle`,
      condition: haveNumint,
      action: descargarDetalle
    },
    {
      icon: 'subir',
      text: `Importar detalle`,
      upload: true,
      accept: '.xlsx',
      fileAction: (file: File) => {
        importar(file)
      }
    }
  ]
}

export const buttonPropertiesPrintPDF: ButtonProperties = {
  color: 'gris',
  icon: 'pdf',
  texto: 'Imprimir con diferencias'
}

export function optionsDropdownPrintPDF(
  printAll: () => void,
  printOnlyDiferents: () => void,
): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: `Todos`,
      action: printAll
    },
    {
      icon: 'imprimir',
      text: `Con diferencias`,
      action: printOnlyDiferents
    }
  ]
}