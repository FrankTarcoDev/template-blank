export const FORM_CUENTA_ALTERNATIVA_PLAN_CUENTAS = [
  {
    label: 'Orden',
    fieldname: 'orden',
    disabled: false,
    required: true,
    wlabel: 150,
    maxlen: null, // NUMBER en DDL
    class: 'col-lg-10 mb-1'
  },
  {
    label: 'Código',
    fieldname: 'codigo',
    required: true,
    wlabel: 150,
    maxlen: 20, // VARCHAR2(20 BYTE)
    class: 'col-lg-10 mb-1'
  },
  {
    label: 'Descripción Código',
    fieldname: 'descodigo',
    required: true,
    wlabel: 150,
    maxlen: 100, // VARCHAR2(100 BYTE)
    class: 'col-lg-10 mb-1'
  },
  {
    label: 'Comentario',
    fieldname: 'vstrg',
    required: true,
    wlabel: 150,
    maxlen: 30, // VARCHAR2(30 BYTE)
    class: 'col-lg-10 mb-1'
  }
]