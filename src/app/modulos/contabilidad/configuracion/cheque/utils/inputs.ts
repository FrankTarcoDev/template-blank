import { Operacion } from "@contabilidad/configuracion/operaciones/models/operacion.model";
import { InputConfig } from "ng-components-tsi";

export const configInputsCheques = (bancos:Operacion[]): InputConfig[] => [
  {
    label: 'Bancos',
    fieldname: 'codban',
    disabled: false,
    required: true,
    wlabel: 120,
    maxlen: 10,
    class: 'col-md-12 col-lg-12 mb-1',
    modelo:'doble',
    lista: bancos,
    keyCodigo:'codban',
    keyDescri:'descri',
    joinInfo:true
  },
  {
    label: 'Serie',
    fieldname: 'serie',
    wlabel: 120,
    maxlen: 50,
    required: true,
    class: 'col-md-8 mb-1',
  },

  {
    label: 'Desde',
    fieldname: 'cdesde',
    wlabel: 120,
    maxlen: 50,
    required: true,
    class: 'col-md-8 mb-1',
    type:'number'
  },

  {
    label: 'Hasta',
    fieldname: 'chasta',
    wlabel: 120,
    maxlen: 50,
    required: true,
    class: 'col-md-8 mb-1',
    type:'number'
  }
];
