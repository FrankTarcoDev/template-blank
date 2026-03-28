import { InputConfig } from "ng-components-tsi";
import { situacionList } from "./constantes";


export const configInputsProyecto:InputConfig[] = [
    {
    label: 'Código',
    fieldname: 'codigo',
    disabled: false,
    required: true,
    wlabel: 180,
    maxlen: 10,
    class: 'col-md-12 col-lg-8 mb-1'
  },
  {
    label: 'Situación',
    fieldname: 'situac',
    wlabel: 180,
    maxlen: 50,
    type: 'select',
    lista: situacionList,
    keyCodigo: 'codigo',
    keyDescri: 'descri',
    withTodos: false,
    class: 'col-md-12 mb-1'
  },
  {
    label: 'Descripción',
    fieldname: 'descri',
    wlabel: 180,
    maxlen: 50,
    required: true,
    class: 'col-md-12 mb-1'
  },
  {
    label: 'Presupuesto en soles',
    fieldname: 'presup01',
    wlabel: 180,
    type: 'number-format-decimal',
    position: 'end' as 'end',
    maxlen: 50,
    required: true,
    class: 'col-md-12 col-lg-8 mb-1'
  },
  {
    label: 'Presupuesto en dólares',
    fieldname: 'presup02',
    wlabel: 180,
    type: 'number-format-decimal',
    position: 'end' as 'end',
    maxlen: 50,
    required: true,
    class: 'col-md-12 col-lg-8 mb-1'
  },
  {
    label: 'Fecha de inicio',
    fieldname: 'finicio',
    wlabel: 180,
    type: 'date',
    position: 'center' as 'center',
    maxlen: 50,
    class: 'col-md-12 col-lg-8 mb-1'
  },
  {
    label: 'Fecha de fin',
    fieldname: 'ffin',
    wlabel: 180,
    type: 'date',
    position: 'center' as 'center',
    maxlen: 50,
    class: 'col-md-12 col-lg-8 mb-1'
  }
  ]