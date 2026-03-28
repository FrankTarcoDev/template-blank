import { InputConfig } from "ng-components-tsi";

export const FORM_MANTENIMIENTO_CODIGO: InputConfig[] = [
  {
    label: 'Código',
    fieldname: 'codigo',
    fieldname2: 'situac',
    required: true,
    disabled: false,
    wlabel: 120,
    maxlen: 10,
    class: 'col-lg-8',
    type: 'input-switch'
  },
  {
    label: 'Descripción',
    fieldname: 'descri',
    required: true,
    wlabel: 120,
    maxlen: 50,
    class: 'mb-1',
  },
  {
    label: 'Abreviatura',
    fieldname: 'abrevi',
    required: true,
    wlabel: 120,
    maxlen: 50,
    class: 'mb-1',
  },
  {
    label: 'Predeterminado',
    modelo: 'check',
    fieldname: 'swdefaulBool',
    wlabel: 120,
    maxlen: 50,
    class: 'col-md-6 mb-1',
  }
]