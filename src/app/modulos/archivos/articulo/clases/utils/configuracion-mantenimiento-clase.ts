import { InputConfig } from "ng-components-tsi";

export const FORM_MANTENIMIENTO_CLASE: InputConfig[] = [
  {
    label: 'Clase',
    fieldname: 'clase',
    fieldname2: 'situac',
    required: true,
    disabled: false,
    wlabel: 120,
    maxlen: 8,
    class: 'col-lg-8',
    type: 'input-switch'
  },
  {
    label: 'Descripción',
    fieldname: 'descri',
    required: true,
    wlabel: 120,
    maxlen: 50,
    class: 'mb-1'
  },
  {
    label: 'Longitud',
    fieldname: 'longit',
    required: true,
    wlabel: 120,
    maxlen: 9,
    type: 'number-integer',
    class: 'mb-1'
  },
  {
    label: 'Nro. correlativo',
    fieldname: 'swcorr',
    disabled: false,
    wlabel: 120,
    class: 'col-lg-8 mb-1',
    type: 'select',
    lista: [
      { codigo: 'A', descri: 'Automático' },
      { codigo: 'M', descri: 'Manual' },
      { codigo: 'S', descri: 'Semiautomático' },
    ],
    keyCodigo: 'codigo',
    keyDescri: 'descri',
    joinInfo: true
  },
  {
    label: 'Correlativo',
    fieldname: 'correl',
    disabled: false,
    wlabel: 120,
    maxlen: 9,
    type: 'number-integer',
    class: 'col-lg-8 mb-1',
    row: true
  },
  {
    label: 'Secuencia',
    modelo: 'check',
    fieldname: 'secuenBool',
    wlabel: 120,
    class: 'col-md-3 mt-1'
  },
  {
    label: 'Obligatorio',
    modelo: 'check',
    fieldname: 'obligaBool',
    wlabel: 120,
    class: 'col-md-3 mt-1'
  },
  {
    label: 'Inc. Cert.',
    modelo: 'check',
    fieldname: 'inccertBool',
    wlabel: 120,
    class: 'col-md-3 mt-1'
  }
]