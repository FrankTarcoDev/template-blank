import { InputConfig } from "ng-components-tsi";

export const configInputsMotivoDestino = (update:boolean): InputConfig[] => [
  {
    label: 'Codigo',
    fieldname: 'codigo',
    fieldname2:'situac',
    type:'input-switch',
    disabled: update,
    required: true,
    wlabel: 100,
    maxlen: 10,
    class: 'col-md-12 col-lg-8 mb-1',
  },
  {
    label: 'Descripcion',
    fieldname: 'descri',
    wlabel: 100,
    maxlen: 50,
    required: true,
    class: 'col-md-12 mb-1',
  }
];
