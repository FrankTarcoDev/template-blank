import { InputConfig } from "ng-components-tsi";

export const FORM_MANTENIMIENTO_CLASE: InputConfig[] = [
  {
    label: 'Clase',
    fieldname: 'clase',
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
    label: 'Longitud',
    fieldname: 'longit',
    required: true,
    wlabel: 120,
    maxlen: 50,
    class: 'mb-1',
  },
  {
    label: 'Secuencia',
    modelo: 'check',
    fieldname: 'secuenBool',
    wlabel: 120,
    maxlen: 50,
    class: 'col-md-2 mb-1',
  },
  {
    label: 'Obligatorio',
    modelo: 'check',
    fieldname: 'obligaBool',
    wlabel: 120,
    maxlen: 50,
    class: 'col-md-2 mb-1',
  }
]