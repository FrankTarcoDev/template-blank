import { InputConfig } from "ng-components-tsi"

export const FORM_DIRECCION_ENVIO:InputConfig[] = [
  {
    label: 'Código',
    fieldname: 'codenv',
    disabled: false,
    wlabel: 120,
    maxlen: null, // NUMBER en DDL
    class: 'col-lg-6 mb-1'
  },
  {
    label: 'Sede',
    fieldname: 'descri',
    fieldname2: 'swacti',
    required: true,
    wlabel: 120,
    maxlen: 50, // VARCHAR2(50 CHAR)
    class: 'mb-1',
    type: 'input-switch'
  },
  {
    label: 'Dirección',
    fieldname: 'direc1',
    required: true,
    wlabel: 120,
    maxlen: 150, // VARCHAR2(150 BYTE)
    class: 'mb-1'
  },
  {
    label: 'Referencia',
    fieldname: 'direc2',
    wlabel: 120,
    maxlen: 150, // VARCHAR2(150 BYTE)
    class: 'mb-1'
  },
  {
    label: 'Código EAN',
    fieldname: 'codcen',
    wlabel: 120,
    maxlen: 50, // VARCHAR2(50 CHAR)
    class: 'mb-1'
  },
  {
    label: 'Teléfono',
    fieldname: 'telenv',
    wlabel: 120,
    maxlen: 50, // VARCHAR2(50 CHAR)
    class: 'mb-1'
  },
  {
    label: 'Celular',
    fieldname: 'faxenv',
    wlabel: 120,
    maxlen: 50, // VARCHAR2(50 BYTE)
    class: 'mb-1'
  },
  {
    label: 'Sunat anexo',
    fieldname: 'sunatAnexo',
    wlabel: 120,
    maxlen: 20, // VARCHAR2(20 CHAR)
    class: 'mb-1'
  }
]