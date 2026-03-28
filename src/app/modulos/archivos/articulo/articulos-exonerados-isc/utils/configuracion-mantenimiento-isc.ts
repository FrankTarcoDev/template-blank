import { InputConfig } from "ng-components-tsi";

export const FORM_MANTENIMIENTO_ISC = (inventariosList: any[], monedasList: any[], unidadesList: any[]): InputConfig[] => [
  {
    label: 'Tipo de inventario',
    fieldname: 'tipinv',
    wlabel: 120,
    disabled: true,
    type: 'select',
    lista: inventariosList,
    keyCodigo: 'tipinv',
    keyDescri: 'dtipinv',
    class: 'col-lg-12 mb-1',
    joinInfo: true
  },
  {
    label: 'Artículo',
    fieldname: 'articulo',
    wlabel: 120,
    disabled: true,
    class: 'mb-1'
  },
  {
    label: 'Moneda',
    fieldname: 'codmon',
    wlabel: 120,
    disabled: true,
    type: 'select',
    lista: monedasList,
    keyCodigo: 'codmon',
    keyDescri: 'desmon',
    class: 'col-lg-8 mb-1',
    joinInfo: true
  },
  {
    label: 'U. medida',
    fieldname: 'coduni',
    required: true,
    wlabel: 120,
    type: 'select',
    lista: unidadesList,
    keyCodigo: 'coduni',
    keyDescri: 'desuni',
    class: 'col-lg-8 mb-1',
    joinInfo: true
  },
  {
    label: 'Tipo de ISC',
    fieldname: 'tipisc',
    required: true,
    wlabel: 120,
    type: 'select',
    lista: [
      { codigo: '01', descri: 'Sistema de valor (%)' },
      { codigo: '02', descri: 'Sistema de precios de venta al público (%)' },
      { codigo: '03', descri: 'Aplicación al monto fijo' }
    ],
    keyCodigo: 'codigo',
    keyDescri: 'descri',
    class: 'col-lg-8 mb-1',
    joinInfo: true
  },
  {
    label: 'Porcentaje',
    fieldname: 'valor',
    required: true,
    wlabel: 120,
    type: 'number-format-decimal',
    class: 'col-lg-6',
    position: 'end'
  }
]