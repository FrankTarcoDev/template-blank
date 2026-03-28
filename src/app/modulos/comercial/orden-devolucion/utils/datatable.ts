import { TableData } from "../../../../shared/models/table-data.model";

export const datatableOrdenDevolucion: TableData[] = [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Situación', fieldname: 'situacNombre' },
    { caption: 'Nro Adj', fieldname: 'countadj' },
    { caption: 'Estado', fieldname: 'situacdaNombre' },
    { caption: 'Motivo', fieldname: 'desmot' },
    { caption: 'Serie', fieldname: 'serie' },
    { caption: 'Número', fieldname: 'numero' },
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Razón social', fieldname: 'razonsocial' },
    { caption: 'Moneda', fieldname: 'moneda' },
    { caption: 'Venta Inafecto', fieldname: 'monina', tipo: 'decimal' },
    { caption: 'Venta Afecto', fieldname: 'monafe', tipo: 'decimal' },
    { caption: 'I.G.V.', fieldname: 'monigv', tipo: 'decimal' },
    { caption: 'Precio Venta', fieldname: 'preven', tipo: 'decimal' },
    { caption: 'F.Creación', fieldname: 'fcreac', tipo: 'fecha' },
    { caption: 'Creado por', fieldname: 'ucreac' },
    { caption: 'F.Actualización', fieldname: 'factua', tipo: 'fecha' },
    { caption: 'Actualizado por', fieldname: 'uactua' }
]