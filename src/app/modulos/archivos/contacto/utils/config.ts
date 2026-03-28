import { InputConfig } from "ng-components-tsi";

export const FORM_CONTACTO:InputConfig[] = [
  {
    label: 'Código',
    fieldname: 'codcont',
    required: true,
    disabled: false,
    wlabel: 120,
    maxlen: null, // NUMBER en DDL
    class: 'col-md-6 mb-1',
  },
  {
    label: 'Nombre',
    fieldname: 'nomcont',
    fieldname2: 'activo',
    disabled: false,
    required: true,
    wlabel: 120,
    maxlen: 100, // VARCHAR2(100 CHAR)
    type: 'input-switch'
  },
  {
    label: 'Direccion',
    fieldname: 'direccion',
    wlabel: 120,
    maxlen: 100, // VARCHAR2(100 CHAR)
    class: 'mb-1'
  },
  {
    label: 'Hobby',
    fieldname: 'hobby',
    wlabel: 120,
    maxlen: 30, // VARCHAR2(30 BYTE)
    class: 'mb-1'
  },
  {
    label: 'Teléfono',
    fieldname: 'telefono',
    wlabel: 120,
    maxlen: 30, // VARCHAR2(30 CHAR)
    class: 'mb-1'
  },
  {
    label: 'Correo',
    fieldname: 'email',
    wlabel: 120,
    maxlen: 100, // VARCHAR2(100 BYTE)
    required: true,
    class: 'mb-1'
  },
  {
    label: 'Cargo',
    fieldname: 'cargo',
    wlabel: 120,
    maxlen: 100, // VARCHAR2(100 BYTE)
    class: 'mb-1'
  },
  {
    label: 'Observación',
    fieldname: 'observacion',
    wlabel: 120,
    maxlen: 1000, // VARCHAR2(1000 BYTE)
    class: 'mb-1'
  },
  {
    label: 'Felicitación',
    fieldname: 'felicitacion',
    wlabel: 120,
    maxlen: null, // TIMESTAMP
    class: 'col-md-6 mb-1',
    type: 'date'
  }
]