export const FORM_INFO_MANTENIMIENTO_CLIENTE_INPUTS = {
    TIPO_PERSONA:        { title: 'Tipo de persona',        key: 'codtpe',         type: 'select',         required: true,  len: null }, // NUMBER en DDL
    FECHA_INGRESO:       { title: 'Ingreso',                key: 'fecing',         type: 'date',           required: false, len: null }, // DATE en DDL
    VALIDA_IDENTIDAD:    { title: 'Valida identidad',       key: 'valident',       type: 'checkbox',       required: false, len: 1    }, // CHAR(1)
    TIPO_IDENTIDAD:      { title: 'Tipo de identidad',      key: 'tident',         type: 'select',         required: true,  len: 2    }, // CHAR(2)
    DOC_IDENTIDAD:       { title: 'Doc. Identidad',         key: 'dident',         type: 'number-integer', required: true,  len: 20   }, // VARCHAR2(20)
    CODIGO:              { title: 'Código',                 key: 'codcli',         type: 'number-integer', required: true,  len: 20   }, // VARCHAR2(20)
    RAZON_SOCIAL:        { title: 'Razón Social',           key: 'razonc',         type: 'text',           required: true,  len: 200  }, // VARCHAR2(200)
    DIRECCION1:          { title: 'Dirección 1',            key: 'direc1',         type: 'text',           required: true,  len: 200  }, // VARCHAR2(200)
    DIRECCION2:          { title: 'Dirección 2',            key: 'direc2',         type: 'text',           required: false, len: 100  }, // VARCHAR2(100)
    APELLIDO_PATERNO:    { title: 'Apellido Paterno',       key: 'apellidopaterno',type: 'text',           required: false, len: 60   }, // No existe en DDL
    APELLIDO_MATERNO:    { title: 'Apellido Materno',       key: 'apeliidomaterno',type: 'text',           required: false, len: 60   }, // No existe en DDL
    NOMBRES:             { title: 'Nombres',                key: 'nombres',        type: 'text',           required: false, len: 60   }, // No existe en DDL
    EMAIL:               { title: 'Correo Electrónico',     key: 'email',          type: 'text',           required: false, len: 50   }, // VARCHAR2(50)
    TELEFONO:            { title: 'Teléfono',               key: 'telefono',       type: 'text',           required: false, len: 50   }, // VARCHAR2(50)
    CELULAR:             { title: 'Celular',                key: 'fax',            type: 'text',           required: false, len: 50   }, // VARCHAR2(50)
    DNI:                 { title: 'DNI',                    key: 'nrodni',         type: 'number-integer', required: false, len: 8    }, // No existe en DDL
    SEXO:                { title: 'Sexo',                   key: 'sexo',           type: 'select',         required: false, len: 1    }, // No existe en DDL
    VENDEDOR:            { title: 'Vendedor',               key: 'codven',         type: 'select',         required: true,  len: null }, // NUMBER en DDL
    TITULO_LISTA:        { title: 'Titulo de lista',        key: 'codtit',         type: 'select',         required: true,  len: null }, // NUMBER en DDL
    CONCEPTO_IMPOSITIVO: { title: 'Concepto impositivo',    key: 'regret',         type: 'select',         required: true,  len: null }, // NUMBER en DDL
    OBSERVACION:         { title: 'Observacion',            key: 'observ',         type: 'text-area',      required: false, len: 2000 }  // VARCHAR2(2000)
} as const


export const FORM_INFO_MANTENIMIENTO_CLIENTE_BANCOS_INPUTS = {
    FINANCIERA:  { title: 'Financiera',  key: 'codban',  type: 'select', required: true,  len: null }, // No existe en DDL
    TIPO_CUENTA: { title: 'Tipo cuenta', key: 'tipcta',  type: 'select', required: true,  len: null }, // NUMBER en DDL (TIPCTA)
    MONEDA:      { title: 'Moneda',      key: 'tipmon',  type: 'select', required: true,  len: 5    }, // VARCHAR2(5)
    NRO_CUENTA:  { title: 'N° Cuenta',   key: 'cuenta',  type: 'text',   required: true,  len: 20  }  // VARCHAR2(100)
} as const