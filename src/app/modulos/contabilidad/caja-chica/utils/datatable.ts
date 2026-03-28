import { TableData } from "ng-components-tsi";

export const datatableCajaChica: TableData[] = [
    { caption: 'Num. Caja', fieldname: 'numint', swmobile:true },
    { caption: 'Planilla', fieldname: 'planilla', swmobile:true },
    { caption: 'Motivo', fieldname: 'desmot', swmobile:true },
    { caption: 'Fecha', fieldname: 'femisi', tipo:'fecha' ,swmobile:true },
    { caption: 'Situación', fieldname: 'situac', tipo:'cell-render',swmobile:true },
    { caption: 'Estado', fieldname: 'aprobado', tipo:'cell-render', swmobile:true },
    { caption: 'Concepto', fieldname: 'concep' },
    { caption: 'Personal', fieldname: 'personal', swmobile:true },
    { caption: 'Moneda', fieldname: 'moneda', swmobile:true },
    { caption: 'Saldo', fieldname: 'saldo', tipo:'cell-render', swmobile:true }
    
]

export const datatableDetalleCajaChica: TableData[] = [
    { caption: 'Adj', fieldname: 'countadj' },
    { caption: 'Numint', fieldname: 'numint' },
    { caption: 'Periodo', fieldname: 'periodo', swmobile:true },
    { caption: 'Mes', fieldname: 'mes', swmobile:true },
    { caption: 'Libro', fieldname: 'libro', swmobile:true },
    { caption: 'Asiento', fieldname: 'asiento', swmobile:true },
    { caption: 'Tip. Doc.', fieldname: 'tdocum' },
    { caption: 'Situac.', fieldname: 'situac', tipo:'cell-render' },
    { caption: 'Cod.Proveedor', fieldname: 'codpro' },
    { caption: 'Razón social', fieldname: 'razon' },
    { caption: 'Sucursal', fieldname: 'sucursal' },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha', },
    { caption: 'Serie - Numero', fieldname: 'serienumero', swmobile:true },
    { caption: 'Importe', fieldname: 'importe', tipo:'decimal', swmobile:true },
    { caption: 'F. Provisión', fieldname: 'fingre', tipo:'fecha' },
    { caption: 'Concepto', fieldname: 'concep' },
    { caption: 'Tipo Cambio', fieldname: 'tipcam', tipo:'decimal', decimales:3 },
    { caption: 'Cuenta', fieldname: 'cuenta' },
    { caption: 'DH', fieldname: 'dh' },
    { caption: 'Moneda', fieldname: 'moneda', swmobile:true },
    { caption: 'Factor', fieldname: 'factor' },
    { caption: 'Dias', fieldname: 'dias' },
    { caption: 'F. Vencimiento', fieldname: 'fvenci', tipo:'fecha' },
    { caption: 'Importe MN', fieldname: 'impor01', tipo:'decimal' },
    { caption: 'Importe ME', fieldname: 'impor02', tipo:'decimal'},
    { caption: 'Base', fieldname: 'base', tipo:'decimal' },
    { caption: 'Base MN', fieldname: 'base01', tipo:'decimal' },
    { caption: 'Base ME', fieldname: 'base02', tipo:'decimal'},
    { caption: 'IGV', fieldname: 'igv', tipo:'decimal' },
    { caption: 'IGV MN', fieldname: 'igv01', tipo:'decimal' },
    { caption: 'IGV ME', fieldname: 'igv02', tipo:'decimal'},
    { caption: 'OComTdoc', fieldname: 'ocomtdoc' },
    { caption: 'OComSer', fieldname: 'ocomser' },
    { caption: 'OcomNum', fieldname: 'ocomnum' },
    { caption: 'TDocumOri', fieldname: 'tdocumori' },
    { caption: 'NSerieOri', fieldname: 'nserieori' },
    { caption: 'NumeroOri', fieldname: 'numeroori' },
    { caption: 'FemisiOri', fieldname: 'femisiori', tipo:'fecha' },
    { caption: 'Cod.Motivo', fieldname: 'motivo' },
    { caption: 'Doc.Det', fieldname: 'ddetrac' },
    { caption: 'F.Detracción', fieldname: 'fdetrac', tipo:'fecha' },
    { caption: 'MotCaja', fieldname: 'motcaja' },
    { caption: 'Cta Gasto', fieldname: 'ctagasto' },
    { caption: 'Cta C.Costo', fieldname: 'ccosto' },
    { caption: 'LibroP', fieldname: 'librop' },
    { caption: 'AsientoP', fieldname: 'asientop' },
    { caption: 'SwAfeccion', fieldname: 'swafeccion' },
    { caption: 'subCCostro', fieldname: 'subccosto' },
    { caption: 'MonedaP', fieldname: 'monedap' },
    { caption: 'SimboloP', fieldname: 'simbolop' },
    { caption: 'ImporteP', fieldname: 'importep', tipo:'decimal' },
    { caption: 'Impor01P', fieldname: 'impor01p', tipo:'decimal' },
    { caption: 'Impor02P', fieldname: 'impor02p', tipo:'decimal' },
    { caption: 'TCambioP', fieldname: 'tcambiop', tipo:'decimal', decimales:3 },
    { caption: 'Imp.Detracción(S/.)', fieldname: 'impdetrac', tipo:'decimal' },
    

]

export const datatableHistorialAprobacionCajaChica: TableData[] = [
    { caption: 'Estado', fieldname: 'situac', tipo: 'cell-render', swmobile: true },
    { caption: 'Usuario de Actualización', fieldname: 'nomuactua', swmobile: true },
    { caption: 'Fecha de Actualización', fieldname: 'factua', tipo: 'fecha', swmobile: true },
    { caption: 'Hora de Actualización', fieldname: 'hactua', swmobile: true },
    { caption: 'Comentario', fieldname: 'observ', swmobile: true }
];

export const datatableDetalleAprobacionCajaChica: TableData[] = [
    { caption: 'Adjunto', fieldname: 'countadj' },
    { caption: 'Numint', fieldname: 'numint' },
    { caption: 'Planilla', fieldname: 'planilla' },
    { caption: 'TipDoc.', fieldname: 'tdocum', swmobile: true },
    { caption: 'Código', fieldname: 'codpro' },
    { caption: 'Razón Social', fieldname: 'razon', swmobile: true },
    { caption: 'Fecha Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    { caption: 'Serie-Numero', fieldname: 'serienumero', swmobile: true },
    { caption: 'Importe', fieldname: 'importe', tipo: 'decimal', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep'},
    { caption: 'Moneda', fieldname: 'moneda', swmobile: true },
    { caption: 'F.Vencimiento', fieldname: 'fvenci', tipo: 'fecha' }
];