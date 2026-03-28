import { InputConfig } from "ng-components-tsi";
import { tlibroClasesHelp } from "./constantes";
import { ClaseLibroContable } from "../models/libro-contable.model";

export const configInputsClase = (list:number[], row?:ClaseLibroContable):InputConfig[] =>  [
    {
    label: 'Clase',
    fieldname: 'clase',
    type:'select',
    disabled: false,
    required: true,
    wlabel: 120,
    maxlen: 10,
    lista:[...tlibroClasesHelp.filter(tc =>
        !list.includes(tc.codigo) ||
        (row && tc.codigo === row.clase)
        )],
    keyCodigo: 'codigo',
    keyDescri: 'descri',
    withTodos:false,
    joinInfo:true,
    class: 'col-md-12 mb-1'
  },
  {
    label: 'Decimal',
    fieldname: 'vreal',
    wlabel: 120,
    maxlen: 50,
    type: 'number-format-decimal',
    position:'end',
    class: 'col-md-6 mb-1'
  },

  {
    label: 'Entero',
    fieldname: 'ventero',
    wlabel: 120,
    maxlen: 50,
    type: 'number-integer',
    class: 'col-md-6 mb-1'
  },

  {
    label: 'Cadena',
    fieldname: 'vstrg',
    wlabel: 120,
    maxlen: 50,
    type: 'text',
    class: 'col-md-6 mb-1'
  },


  {
    label: 'Caracter',
    fieldname: 'vchar',
    wlabel: 120,
    maxlen: 1,
    type: 'text',
    class: 'col-md-6 mb-1'
  },

  {
    label: 'Fecha',
    fieldname: 'vdate',
    wlabel: 120,
    type: 'date',
    class: 'col-md-6 mb-1'
  }

  ]
