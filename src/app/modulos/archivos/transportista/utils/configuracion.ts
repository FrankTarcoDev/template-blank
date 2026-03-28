export const FORM_INFO_MANTENIMIENTO_TRANSPORTISTA = {
    MODALIDAD:                  { title: 'Tipo',                                                          key: 'modalidad',     len: null,  required: true }, // NUMBER en DDL
    ACTIVO:                     { title: 'Activo',                                                        key: 'activo',        len: null,  required: false }, // No existe en DDL
    DEFECTO:                    { title: 'Defecto',                                                       key: 'defaul',        len: 1,     required: false }, // VARCHAR2(1 CHAR)
    MODIFICA_DOC:               { title: 'Permite modificar datos de transportista en guía de remisión',  key: 'modificaendoc', len: null,  required: false }, // No existe en DDL
    CODIGO:                     { title: 'Código',                                                        key: 'codtra',        len: null,  required: true }, // NUMBER en DDL
    RAZON_SOCIAL:               { title: 'Razón social',                                                  key: 'razonc',        len: 100,   required: false }, // VARCHAR2(100)
    DESCRIPCION:                { title: 'Descripción',                                                   key: 'descri',        len: 50,    required: true }, // VARCHAR2(50 CHAR)
    DOMICILIO:                  { title: 'Domicilio',                                                     key: 'domici',        len: 100,   required: false }, // VARCHAR2(100 CHAR)
    RUC:                        { title: 'RUC',                                                           key: 'ruc',           len: 15,    required: false }, // VARCHAR2(15)
    CERTIFICADO:                { title: 'Certificado',                                                   key: 'certificado',   len: 15,    required: false }, // VARCHAR2(15) (CERTIF)
    PLACA:                      { title: 'Placa',                                                         key: 'placa',         len: 50,    required: false }, // VARCHAR2(50)
    TELEFONO:                   { title: 'Teléfono',                                                      key: 'telefono',      len: 80,    required: false }, // VARCHAR2(80)
    CORREO:                     { title: 'Correo',                                                        key: 'email',         len: 80,    required: false }, // VARCHAR2(80)
    OBSERVACION:                { title: 'Observación',                                                   key: 'observ',        len: 3000,  required: false }, // VARCHAR2(3000)
    NOMBRES_CHOFER:             { title: 'Nombres',                                                       key: 'chofer',        len: 100,   required: false }, // VARCHAR2(100)
    APELLIDOS_CHOFER:           { title: 'Apellidos',                                                     key: 'chofer_apell',  len: 100,   required: false }, // VARCHAR2(100 CHAR)
    TIPO_IDENTIDAD_CHOFER:      { title: 'Tipo de identidad',                                             key: 'chofer_tident', len: 2,     required: false }, // VARCHAR2(2)
    DOCUMENTO_IDENTIDAD_CHOFER: { title: 'Documento de identidad',                                        key: 'chofer_dident', len: 20,    required: false }, // VARCHAR2(20)
    LICENCIA_CHOFER:            { title: 'Licencia',                                                      key: 'licencia',      len: 15,    required: false }  // VARCHAR2(15) (LICENC)
} as const