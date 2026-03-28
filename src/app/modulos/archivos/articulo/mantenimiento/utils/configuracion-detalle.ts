
export const FORM_EAN = [
  {
    label: 'Item',
    fieldname: 'item',
    wlabel: 120,
    type: 'number-integer',
    required: true,
    maxlen: null, // NUMBER en DDL
    class: 'col-sm-5 pb-2'
  },
  {
    label: 'EAN',
    fieldname: 'ean',
    wlabel: 120,
    required: true,
    maxlen: 30, // VARCHAR2(30 BYTE)
    class: 'col-sm-9 pb-2'
  }
]