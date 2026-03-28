import { TableData } from "ng-components-tsi";

export const datatableComisionesMensualesPorVendedor: TableData[] = [
    { caption: 'Verificado', tipoCaption: 'check-input', fieldname: 'verifi', tipo: 'check-input', event: true },
    { caption: 'Cod.Ven.', fieldname: 'codven', tipo: 'text-center' },
    { caption: 'Vendedor', fieldname: 'desven' },
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Documento', fieldname: 'dtipdoc' },
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Número', fieldname: 'numdoc' },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'T.Cambio', fieldname: 'tipcam', tipo: 'decimal', decimales: 3 },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Precio de venta', fieldname: 'preven', tipo: 'decimal' },
    { caption: '(%)Comisión', fieldname: 'percom', tipo: 'decimal' },
    { caption: 'Comisión', fieldname: 'comisi', tipo: 'decimal' }
]

export const datatableBusquedaComisiones: TableData[] = [
    { caption: '', fieldname: '', tipo: 'radio-input', event: true },
    { caption: 'ID', fieldname: 'id_periodo' },
    { caption: 'Descripción', fieldname: 'despercom' },
    { caption: 'Periodo', fieldname: 'periodo' },
    { caption: 'Mes', fieldname: 'desmes' },
    { caption: 'F. Inicio', fieldname: 'finicio', tipo: 'fecha' },
    { caption: 'F. Fin', fieldname: 'ffin', tipo: 'fecha' },
    { caption: 'Activo', fieldname: 'situac', tipo: 'check' }
]
