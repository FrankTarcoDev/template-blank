import { InputConfig } from "ng-components-tsi";

export const configInputsUbicacion: InputConfig[] = [
  {
    label: 'Codigo',
    fieldname: 'codubi',
    type:'number-integer',
    wlabel: 150,
    maxlen: 50,
    required: true,
    class: 'col-md-12 col-lg-8 mb-1',
  },
  {
    label: 'Descripcion',
    fieldname: 'desubi',
    wlabel: 150,
    maxlen: 50,
    required: true,
    class: 'col-md-12 mb-1',
  },
  {
    label: 'Abreviatura',
    fieldname: 'abrevi',
    wlabel: 150,
    maxlen: 50,
    required: true,
    class: 'col-md-12 col-lg-12 mb-1',
  },
  {
    label: 'Cuenta contable',
    fieldname: 'cuentacon',
    disabled: false,
    required: false,
    wlabel: 150,
    maxlen: 10,
    class: 'col-md-12 mb-1',
    modelo:'input-buscar',
    buscar:'cuenta',
    viewInput:'cod'
  },
];
