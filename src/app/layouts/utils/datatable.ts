import { TableData } from 'ng-components-tsi';

export const datatableDocPendientes: TableData[] = [
    { caption: 'TipDoc', fieldname: 'abrevi' },
    { caption: 'Comprobante', fieldname: 'comprobante' },
    { caption: 'Operación', fieldname: 'desoperac' },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'F.Vencimiento', fieldname: 'fvenci', tipo: 'fecha' },
    { caption: 'Días mora', fieldname: 'mora' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Total documento', fieldname: 'tdocumento', tipo: 'decimal' },
    { caption: 'Total a cobrar', fieldname: 'saldo', tipo: 'decimal' },
    { caption: 'Banco', fieldname: 'desban' },
    { caption: '#-Banco', fieldname: 'numbco' }
]