export const FORM_INFO_MANTENIMIENTO_PROVEEDOR_INPUTS = {
    TIPO_PERSONA:        { title: 'Tipo de persona',         key: 'codtpe',         type: 'select',         required: true,  len: null }, // NUMBER en DDL
    TIPO_IDENTIDAD:      { title: 'Tipo de identidad',       key: 'tident',         type: 'select',         required: true,  len: 2    }, // CHAR(2)
    DOC_IDENTIDAD:       { title: 'Doc. Identidad',          key: 'dident',         type: 'number-integer', required: true,  len: 20   }, // VARCHAR2(20)
    CODIGO:              { title: 'Código',                  key: 'codcli',         type: 'number-integer', required: true,  len: 20   }, // VARCHAR2(20)
    RAZON_SOCIAL:        { title: 'Razón Social',            key: 'razonc',         type: 'text',           required: true,  len: 200  }, // VARCHAR2(200)
    DIRECCION1:          { title: 'Dirección 1',             key: 'direc1',         type: 'text',           required: true,  len: 200  }, // VARCHAR2(200)
    DIRECCION2:          { title: 'Dirección 2',             key: 'direc2',         type: 'text',           required: false, len: 100  }, // VARCHAR2(100)
    APELLIDO_PATERNO:    { title: 'Apellido Paterno',        key: 'apellidopaterno',type: 'text',           required: false, len: 60   }, // No existe en DDL
    APELLIDO_MATERNO:    { title: 'Apellido Materno',        key: 'apeliidomaterno',type: 'text',           required: false, len: 60   }, // No existe en DDL
    NOMBRES:             { title: 'Nombres',                 key: 'nombres',        type: 'text',           required: false, len: 60   }, // No existe en DDL
    EMAIL:               { title: 'Correo Electrónico',      key: 'email',          type: 'text',           required: false, len: 50   }, // VARCHAR2(50)
    TELEFONO:            { title: 'Teléfono',                key: 'telefono',       type: 'text',           required: false, len: 50   }, // VARCHAR2(50)
    CELULAR:             { title: 'Celular',                 key: 'fax',            type: 'text',           required: false, len: 50   }, // VARCHAR2(50)
    DNI:                 { title: 'DNI',                     key: 'nrodni',         type: 'number-integer', required: false, len: 8    }, // No existe en DDL
    SEXO:                { title: 'Sexo',                    key: 'sexo',           type: 'select',         required: false, len: 1    }, // No existe en DDL
    CONDICION_PAGO:      { title: 'Condición de pago',       key: 'codpagcom',      type: 'select',         required: false, len: null }, // NUMBER en DDL
    CONCEPTO_IMPOSITIVO: { title: 'Retención/Percepción/etc',key: 'regret',         type: 'select',         required: false, len: null }, // NUMBER en DDL
    COMENTARIO:          { title: 'Comentario',              key: 'repres',         type: 'text',           required: false, len: 40   }  // VARCHAR2(40)
} as const;