import { InputConfig } from "ng-components-tsi";

export const FORM_BALANCE_GENERAL:InputConfig[] = [
  {
    label: 'Código',
    fieldname: 'codigo',
    required: true,
    disabled: false,
    wlabel: 120,
    type:'number-integer',
    maxlen: null, // NUMBER en DDL
    class: 'col-md-6 mb-1',
  },
  {
    label: 'Titulo',
    fieldname: 'titulo',
    fieldname2: 'activo',
    disabled: false,
    required: false,
    wlabel: 120,
    class:'mb-1',
    maxlen: 100 // VARCHAR2(100 CHAR)
  },
  {
    label: 'tipo',
    fieldname: 'tipo',
    wlabel: 120,
    maxlen: 1, // VARCHAR2(1 CHAR)
    class: 'mb-1'
  },

  {
    label: 'Código adicional',
    fieldname: 'codadic',
    wlabel: 120,
    type:'number-integer',
    maxlen: 10, // VARCHAR2(10 CHAR)
    class: 'mb-1'
  },

  {
    label: 'Signo',
    fieldname: 'consig',
    wlabel: 120,
    maxlen: 1, // VARCHAR2(1 CHAR)
    class: 'mb-1'
  }
]
