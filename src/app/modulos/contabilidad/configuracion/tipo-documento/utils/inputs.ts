import { InputConfig } from "ng-components-tsi";

export const configInputsTipoDocumento: InputConfig[] = [
    {
        label: 'Código',
        fieldname: 'codigo',
        required: true,
        wlabel: 180,
        maxlen: 2,
        class: 'col-md-12 col-lg-8 mb-1'
    },
    {
        label: 'Descripción',
        fieldname: 'descri',
        required: true,
        wlabel: 180,
        maxlen: 50,
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Abreviatura',
        fieldname: 'abrevi',
        wlabel: 180,
        maxlen: 6,
        class: 'col-md-12 mb-1'
    },
    {
        label: 'Libro',
        fieldname: 'libro',
        wlabel: 180,
        maxlen: 2,
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Información adicional',
        fieldname: 'rinfadi',
        wlabel: 180,
        maxlen: 1,
        type: 'select',
        class: 'col-md-12 mb-1'
    },
    {
        label: 'Sale en Ctas',
        fieldname: 'saleenctas',
        wlabel: 180,
        maxlen: 50,
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Sale en Ctas',
        fieldname: 'saleenctas',
        wlabel: 180,
        maxlen: 50,
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Cta.Gas.Col.Reg.Com',
        fieldname: 'ctagascolregcom',
        wlabel: 180,
        maxlen: 10,
        type: 'select',
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Destino',
        fieldname: 'dh',
        wlabel: 180,
        maxlen: 1,
        type: 'select',
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Signo',
        fieldname: 'signo',
        wlabel: 180,
        maxlen: 1,
        type: 'select',
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Valida documento unico',
        fieldname: 'swchkcompr010',
        wlabel: 180,
        maxlen: 1,
        type: 'text',
        class: 'col-md-12 mb-1'
    },

    {
        label: 'T. Factor IGV',
        fieldname: 'factor',
        wlabel: 180,
        maxlen: 1,
        type: 'select',
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Valor IGV',
        fieldname: 'valor',
        wlabel: 180,
        maxlen: 9,
        type: 'select',
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Tipo',
        fieldname: 'cdocum',
        wlabel: 180,
        maxlen: 9,
        required: true,
        type: 'number-integer',
        class: 'col-md-12 mb-1'
    }
]


type TipoDocumentoFields =
  | 'codigo'
  | 'descri'
  | 'abrevi'
  | 'libro'
  | 'rinfadi'
  | 'saleenctas'
  | 'ctagascolregcom'
  | 'dh'
  | 'signo'
  | 'swchkcompr010'
  | 'factor'
  | 'valor'
  | 'cdocum'

export const FORM_TIPO_DOCUMENTO = configInputsTipoDocumento.reduce(
  (acc, item) => {
    acc[item.fieldname as TipoDocumentoFields] = item
    return acc
  },
  {} as Record<TipoDocumentoFields, InputConfig>
)