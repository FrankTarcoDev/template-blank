export const FORM_INFO_MANTENIMIENTO_ARTICULO = {
    TIPO_INVENTARIO:          { title: 'Tipo de inventario',           key: 'tipinv',   len: null,    required: true }, // NUMBER en DDL
    CODIGO:                   { title: 'Artículo',                     key: 'codart',   len: 40,      required: true }, // VARCHAR2(40)
    DESCRIPCION:              { title: 'Descripción',                  key: 'descri',   len: 200,     required: true }, // VARCHAR2(200)
    UNIDAD_MEDIDA:            { title: 'Unidad de medida',             key: 'coduni',   len: 3,       required: true }, // VARCHAR2(3)
    FECHA_MATRICULA:          { title: 'Fecha de matrícula',           key: 'fmatri',   len: null,    required: true }, // TIMESTAMP
    CONTROL_STOCK:            { title: 'Control de stock',             key: 'consto',   len: null,    required: true }, // NUMBER en DDL
    FACTOR_CONVERSION:        { title: 'Factor conversión',            key: 'faccon',   len: null,    required: true }, // NUMBER(9,5)
    AGRUPA:                   { title: 'Agrupa',                       key: 'agrupa',   len: 1,       required: false }, // CHAR(1)
    OBLIGA_PAGO:              { title: 'Obliga pago adelantado',       key: 'conesp',   len: null,    required: false }, // NUMBER en DDL
    CODIGO_BARRA:             { title: 'Código de barra',              key: 'codbar',   len: 40,      required: false }, // VARCHAR2(40)
    PROVEEDOR:                { title: 'Proveedor',                    key: 'codprv',   len: 20,      required: false }, // VARCHAR2(20)
    CODIGO_FABRICANTE_MARCA:  { title: 'Código de fabricante/marca',   key: 'proart',   len: 50,      required: false }, // VARCHAR2(50)
    CODIGO_OEM:               { title: 'Código OEM',                   key: 'codoem',   len: 50,      required: false }, // VARCHAR2(50)
    COMENTARIO:               { title: 'Comentario/Aplicación',        key: 'wglosa',   len: 250,     required: false }, // VARCHAR2(250)
    DETRACCION_TASA:          { title: 'Tasa de detracción',           key: 'tasdet',   len: 100,     required: false }, // No existe en DDL
    DETRACCION_OPERACION:     { title: 'Tipo de operación',            key: 'tipope',   len: 100,     required: false }, // No existe en DDL
    DETRACCION_BIEN_SERVICIO: { title: 'Tipo de bien o servicio',      key: 'tipbys',   len: 100,     required: false }  // No existe en DDL
} as const

export const FORM_INFO_MANTENIMIENTO_ARTICULO_CLASES_ALTERNATIVAS_INPUTS = {
    CLASE:      { title: 'Clase',       key: 'clase',     required: true,   len: null }, // NUMBER en DDL
    DESCLASE:   { title: 'Descripción', key: 'desclase',  required: true,   len: 100 }, // No existe en DDL
    CODIGO:     { title: 'Código',      key: 'codigo',    required: true,   len: 20 },  // VARCHAR2(20)
    DESCODIGO:  { title: 'Descripción', key: 'descodigo', required: true,   len: 100 }, // No existe en DDL
    DECIMAL:    { title: 'Decimal',     key: 'vreal',     required: null,   len: null }, // NUMBER(12,6)
    CADENA:     { title: 'Cadena',      key: 'vstrg',     required: false,  len: 30 },  // VARCHAR2(30)
    CARACTER:   { title: 'Caracter',    key: 'vchar',     required: false,  len: 1  }   // CHAR(1)
} as const