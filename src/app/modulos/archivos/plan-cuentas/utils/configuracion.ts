export const FORM_INFO_MANTENIMIENTO_PLAN_CUENTAS_INPUTS = {
    CUENTA:                      { title: 'Cuenta',                        key: 'cuenta',           type: 'cuenta',           required: true,  len: 16    }, // VARCHAR2(16)
    DESCRIPCION:                 { title: 'Descripción',                   key: 'nombre',           type: 'text',             required: true,  len: 200   }, // VARCHAR2(200)
    VALIDEZ_DESDE:               { title: 'Validez desde',                 key: 'fhabdes',          type: 'date',             required: false, len: null  }, // TIMESTAMP
    VALIDEZ_HASTA:               { title: 'Validez hasta',                 key: 'fhabhas',          type: 'date',             required: false, len: null  }, // TIMESTAMP
    DEBE_HABER:                  { title: 'Debe/Haber',                    key: 'dh',               type: 'number-integer',   required: true,  len: 1     }, // CHAR(1)
    NIVEL:                       { title: 'Nivel',                         key: 'nivel',            type: 'select',           required: true,  len: null  }, // NUMBER en DDL
    MONEDA01:                    { title: 'Moneda 01',                     key: 'moneda01',         type: 'select',           required: false, len: 3     }, // CHAR(3)
    MONEDA02:                    { title: 'Moneda 02',                     key: 'moneda02',         type: 'select',           required: false, len: 3     }, // CHAR(3)
    ANALITICA:                   { title: 'Análitica',                     key: 'codtana',          type: 'select',           required: false, len: null  }, // NUMBER en DDL
    DESTINO_AUTOMATICO:          { title: 'Destino automático',            key: 'destinoBool',      type: 'radio',            required: false, len: 1     }, // CHAR(1) (DESTINO)
    CHECK_NINGUNO:               { title: 'Ninguno',                       key: 'ningunoBool',      type: 'radio',            required: false, len: 1     }, // CHAR(1) (DESTINO)
    DEBE_DESTINO:                { title: 'Debe',                          key: 'destid',           type: 'cuenta',           required: false, len: 20    }, // VARCHAR2(20)
    HABER_DESTINO:               { title: 'Haber',                         key: 'destih',           type: 'cuenta',           required: false, len: 20    }, // VARCHAR2(20)
    CHECK_IMPUTABLE:             { title: 'Imputable',                     key: 'imputa',           type: 'checkbox',         required: false, len: 1     }, // CHAR(1)
    CHECK_CENTRO_COSTO:          { title: 'Pedir centro de costos',        key: 'ccostoBool',       type: 'radio',            required: false, len: 1     }, // CHAR(1) (CCOSTO)
    CHECK_PROYECTO:              { title: 'Pedir proyecto',                key: 'proyec',           type: 'checkbox',         required: false, len: 1     }, // CHAR(1) (PROYEC)
    CHECK_REFERENCIA:            { title: 'Pedir referencia',              key: 'refere',           type: 'checkbox',         required: false, len: 1     }, // CHAR(1)
    CHECK_BALANCE:               { title: 'Incluir en el balance',         key: 'balance',          type: 'checkbox',         required: false, len: 1     }, // CHAR(1)
    CHECK_CONCILIACION:          { title: 'Conciliación',                  key: 'concilia',         type: 'checkbox',         required: false, len: 1     }, // VARCHAR2(1)
    DOCUMENTO_ORIGEN:            { title: 'Documento origen',              key: 'docori',           type: 'select',           required: false, len: null  }, // NUMBER en DDL
    TIPO_GASTO:                  { title: 'Tipo de gasto',                 key: 'tipgas',           type: 'select',           required: false, len: null  }, // NUMBER en DDL
    COLUMNA_REGISTRO_VENTAS:     { title: 'Columna del registro de ventas',key: 'regvencol',        type: 'select',           required: false, len: null  }, // NUMBER en DDL
    COLUMNA_REGISTRO_COMPRAS:    { title: 'Columna del registro de compras',key: 'regcomcol',       type: 'select',           required: false, len: null  }, // NUMBER en DDL
    COLUMNA_BALANCCE:            { title: 'Columna de balance',            key: 'balancecol',       type: 'select',           required: false, len: 1     }  // VARCHAR2(1)
} as const