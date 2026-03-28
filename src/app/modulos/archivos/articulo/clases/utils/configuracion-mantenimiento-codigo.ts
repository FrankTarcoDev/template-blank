import { InputConfig } from "ng-components-tsi";

export const FORM_MANTENIMIENTO_CODIGO: InputConfig[] = [
  {
    label: 'Código',
    fieldname: 'codigo',
    fieldname2: 'situac',
    required: true,
    disabled: false,
    wlabel: 120,
    maxlen: 2,
    class: 'col-lg-8',
    type: 'input-switch'
  },
  {
    label: 'Descripción',
    fieldname: 'descri',
    required: true,
    wlabel: 120,
    maxlen: 55,
    class: 'mb-1',
  },
  {
    label: 'Abreviatura',
    fieldname: 'abrevi',
    required: true,
    wlabel: 120,
    maxlen: 3,
    class: 'mb-1',
  },
  {
    label: 'Predeterminado',
    modelo: 'check',
    fieldname: 'swdefaulBool',
    wlabel: 120,
    class: 'col-md-6 mt-1',
  }
]