import { InputConfig } from "ng-components-tsi";

export const FORM_SALDO_BANCO:InputConfig[] = [
  {
    label: 'Debe MN',
    fieldname: 'debe01',
    type:'number-format-decimal',
    disabled: false,
    position:'end',
    wlabel: 120,
    maxlen: null,
    class: 'col-md-12 mb-1',
  },
  {
    label: 'Debe ME',
    fieldname: 'debe02',
    type:'number-format-decimal',
    disabled: false,
    position:'end',
    wlabel: 120,
    maxlen: null,
    class: 'col-md-12 mb-1',
  },
  {
    label: 'Haber MN',
    fieldname: 'haber01',
    type:'number-format-decimal',
    disabled: false,
    position:'end',
    wlabel: 120,
    maxlen: null,
    class: 'col-md-12 mb-1',
  },
  {
    label: 'Haber ME',
    fieldname: 'haber02',
    type:'number-format-decimal',
    disabled: false,
    position:'end',
    wlabel: 120,
    maxlen: null,
    class: 'col-md-12 mb-1',
  },
]
