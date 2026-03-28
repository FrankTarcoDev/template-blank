import { TableData } from "ng-components-tsi"

export const dataTableListaPrecioArticulos: TableData[] = [
    { caption: 'ID', fieldname: 'codart' },
    { caption: 'Artículo', fieldname: 'desart' },
    { caption: 'Unidad', fieldname: 'codund' },
    { caption: 'Moneda', fieldname: 'simbolo' },
    { caption: 'Precio', fieldname: 'precio', tipo: 'decimal', decimales: 3 },
    { caption: 'Dscto 1', fieldname: 'desc01', tipo: 'decimal' },
    { caption: 'Dscto 2', fieldname: 'desc02', tipo: 'decimal' },
    { caption: 'Dscto 3', fieldname: 'desc03', tipo: 'decimal' },
    { caption: 'Dscto 4', fieldname: 'desc04', tipo: 'decimal' },
    { caption: 'Desc./Incre', fieldname: 'desinc', tipo: 'decimal' },
    { caption: 'Tot.Neto', fieldname: 'totalneto', tipo: 'decimal' },
    { caption: 'Md.Prec', fieldname: 'modpre', tipo: 'cell-render' },
    { caption: 'I.G.V.', fieldname: 'incigv', tipo: 'cell-render' },
    { caption: '%I.G.V.', fieldname: 'porigv', tipo: 'decimal' },
    { caption: '%Dscto.Max', fieldname: 'desmax', tipo: 'decimal' },
    { caption: 'Dscto.Max', fieldname: 'desmaxmon', tipo: 'decimal', decimales: 3 },
    { caption: 'SKU', fieldname: 'sku' },
    { caption: 'Utilidad(%)', fieldname: 'margen', tipo: 'decimal' },
    { caption: 'Otros(%)', fieldname: 'otros', tipo: 'decimal' },
    { caption: 'Flete(%)', fieldname: 'flete', tipo: 'decimal' },
]