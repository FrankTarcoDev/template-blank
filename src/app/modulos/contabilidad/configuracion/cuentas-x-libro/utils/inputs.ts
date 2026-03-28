import { TProyectos } from "@contabilidad/configuracion/proyectos/models/TProyectos.model";
import { InputConfig } from "ng-components-tsi";
import { dhList } from "shared-tsi";


export const configInputsCuentasPorLibros = (proyectos:TProyectos[]): InputConfig[] => [
  {
    label: 'Cuenta',
    fieldname: 'cuenta',
    disabled: true,
    required: true,
    wlabel: 100,
    maxlen: 10,
    class: 'col-md-12 col-lg-8 mb-1',
  },
  {
    label: 'Nombre',
    fieldname: 'nombre',
    wlabel: 100,
    maxlen: 50,
    required: true,
    class: 'col-md-12 mb-1',
  },
  {
    label: 'DH',
    fieldname: 'dh',
    wlabel: 100,
    required:true,
    type: 'select',
    lista: dhList,
    keyCodigo: 'codigo',
    keyDescri: 'descri',
    withTodos: false,
    class: 'col-md-12 mb-1',
    joinInfo:true
  },

  {
    label: 'Proyecto',
    fieldname: 'tproyec',
    wlabel: 100,
    maxlen: 50,
    type: 'select',
    lista: proyectos,
    keyCodigo: 'codigo',
    keyDescri: 'descri',
    withTodos: false,
    class: 'col-md-12 mb-1',
    joinInfo:true
  },
];
