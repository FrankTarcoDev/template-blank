export const tableHeaderCobrar = [
    { caption: 'Cuenta',fieldname: 'cuenta'},
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'Razon Social', fieldname: 'doc_razonc'},
    { caption: 'CP', fieldname: 'abrevi' },
    { caption: 'Num. Int', fieldname: 'numint' },
    { caption: 'Serie', fieldname: 'doc_serie' },
    { caption: 'Número', fieldname: 'doc_numero'},
    { caption: 'Moneda', fieldname: 'doc_moneda' },
    { caption: 'Importe Original', fieldname: 'doc_importe', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'doc_saldo', tipo: 'decimal' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Amortización', fieldname: 'amorti', tipo: 'decimal' },
    { caption: 'Amortización MN', fieldname: 'impor01', tipo: 'decimal' },
    { caption: 'Amortización ME', fieldname: 'impor02', tipo: 'decimal' },
    { caption: 'T. Cambio', fieldname: 'tipcam',tipo:'decimal', decimales: 3},
    { caption: 'Referencia', fieldname: 'doccan' },
    { caption: 'F. Emisión', fieldname: 'doc_femisi',tipo:'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'doc_fvenci',tipo:'fecha' },
    { caption: 'T. Operación', fieldname: 'tope' },
    { caption: 'Nro. Operación', fieldname: 'numbco' }
  ];

export const tableHeaderPagar = [
    { caption: 'Cuenta',fieldname: 'cuenta'},
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'Razon Social', fieldname: 'doc_razonc'},
    { caption: 'CP', fieldname: 'abrevi' },
    { caption: '#Documento', fieldname: 'docume' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Importe Original', fieldname: 'doc_importe', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'doc_saldo', tipo: 'decimal' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Amortización', fieldname: 'amorti', tipo: 'decimal' },
    { caption: 'Amortización MN', fieldname: 'impor01', tipo: 'decimal' },
    { caption: 'Amortización ME', fieldname: 'impor02', tipo: 'decimal' },
    { caption: 'T. Cambio', fieldname: 'tipcam',tipo:'decimal', decimales: 3},
    { caption: 'Referencia MN', fieldname: 'refere01' },
    { caption: 'Referencia ME', fieldname: 'refere02' },
    { caption: 'F. Emisión', fieldname: 'doc_femisi',tipo:'fecha' },
    { caption: 'F. Vencimiento', fieldname: 'doc_fvenci',tipo:'fecha' },
    { caption: 'T. Operación', fieldname: 'tope' },
    { caption: 'Nro. Operación', fieldname: 'numbco' },
    { caption: 'Tipo', fieldname: 'tipo' },
    { caption: 'Docu', fieldname: 'docu' }
  ];

export const tableHeaderOperaciones = [
    { caption: 'Cuenta',fieldname: 'cuenta'},
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'N° Operación', fieldname: 'codban'},
    { caption: 'T. cancelación.', fieldname: 'tipdep' },
    { caption: 'Depósito contable', fieldname: 'deposito', tipo: 'decimal' },
    { caption: 'Depósito S/.', fieldname: 'impor01', tipo: 'decimal' },
    { caption: 'Depósito $', fieldname: 'impor02', tipo: 'decimal' },
    { caption: 'T. Cambio', fieldname: 'tipcam',tipo:'decimal', decimales: 3},
    { caption: 'Situación', fieldname: 'situac' }
  ];