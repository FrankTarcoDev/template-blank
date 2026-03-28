import { InputConfig } from "ng-components-tsi";

export const configInputs:InputConfig[] = [
    {
    label: 'Código',
    fieldname: 'codlib',
    fieldname2:'swacti',
    type:'input-switch',
    disabled: false,
    required: true,
    wlabel: 120,
    maxlen: 3,
    class: 'col-md-12 col-lg-8 mb-1'
  },
  {
    label: 'Motivo',
    fieldname: 'motivo',
    wlabel: 120,
    maxlen: 50,
    type: 'select',
    lista: null,
    keyCodigo: 'cod',
    keyDescri: 'descri',
    withTodos: false,
    class: 'col-md-12 mb-1',
    joinInfo:true
  },
  {
    label: 'Descripción',
    fieldname: 'descri',
    wlabel: 120,
    maxlen: 50,
    required: true,
    class: 'col-md-12 mb-1'
  },
  {
    label: 'Abreviatura',
    fieldname: 'abrevi',
    wlabel: 120,
    maxlen: 6,
    required: true,
    class: 'col-md-12 mb-1'
  }
  ]

  