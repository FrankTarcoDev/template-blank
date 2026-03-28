export const FORM_INFO_MANTENIMIENTO_SUBCENTRO_COSTO = {
    TIPO_SUBCENTRO:          { title: 'Tipo',                key: 'tipcli',   len: 1,     required: true }, // CHAR(1) en CLIENTE
    CODIGO:                  { title: 'Código',              key: 'codcli',   len: 20,    required: true }, // VARCHAR2(20)
    VALIDA_IDENTIDAD:        { title: 'Valida identidad',    key: 'valident', len: 1,     required: false }, // CHAR(1)
    APELLIDOS_NOMBRES:       { title: 'Apellidos y nombres', key: 'descri',   len: 200,   required: true }, // RAZONC VARCHAR2(200)
    TIPO_IDENTIDAD:          { title: 'Tipo de identidad',   key: 'tident',   len: 2,     required: true }, // CHAR(2)
    DOCUMENTO_IDENTIDAD:     { title: 'Doc. de identidad',   key: 'dident',   len: 20,    required: true }  // VARCHAR2(20)
} as const