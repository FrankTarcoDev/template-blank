import { TableData } from "ng-components-tsi"

export const dataTableMantenimientoArticulos: TableData[] = [
    { caption: 'Código', fieldname: 'codart', swmobile: true },
    { caption: 'Descripción', fieldname: 'descri', swmobile: true },
    { caption: 'Unidad medida', fieldname: 'coduni', swmobile: true },
    { caption: 'Cod. Fabricante', fieldname: 'proart' },
    { caption: 'Aplicación/Comentario', fieldname: 'wglosa' },
    { caption: 'Cod. OEM', fieldname: 'codoem' },
    { caption: 'Activo', fieldname: 'codcla9', tipo: 'cell-render', swmobile: true }
]

export const dataTableClaseArticulo: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'desclase' },
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Desc. Codigo', fieldname: 'descodigo' }
]

export const dataTableEspecificaciones: TableData[] = [
    { caption: 'Código', fieldname: 'codesp' },
    { caption: 'Descripción', fieldname: 'descri' },
    { caption: 'Vreal', fieldname: 'vreal', tipo: 'decimal' },
    { caption: 'Vstrg', fieldname: 'vstrg' },
    { caption: 'Vchar', fieldname: 'vchar' },
    { caption: 'Vdate', fieldname: 'vdate', tipo: 'fecha' },
    { caption: 'Vtime', fieldname: 'vtime' },
    { caption: 'Ventero', fieldname: 'ventero' },
]

export const dataTableSelectEspecificacion: TableData[] = [
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'descri' }
]

export const dataTableClasesAlternativas: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'desclase' },
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'descodigo' },
    { caption: 'Caracter', fieldname: 'vchar' },
    { caption: 'Decimal', fieldname: 'vreal' },
    { caption: 'Cadena', fieldname: 'vstrg' }
]

export const dataTableListaPrecios: TableData[] = [
    { caption: 'Código', fieldname: 'codart' },
    { caption: 'Título', fieldname: 'destit' },
    { caption: 'Precio', fieldname: 'precio', tipo: 'decimal' },
    { caption: 'Dsct1', fieldname: 'desc01', tipo: 'decimal' },
    { caption: 'Dsct2', fieldname: 'desc02', tipo: 'decimal' },
    { caption: 'Dsct3', fieldname: 'desc03', tipo: 'decimal' },
    { caption: 'Dsct4', fieldname: 'desc04', tipo: 'decimal' },
    { caption: 'Total neto', fieldname: 'total', tipo: 'decimal' }
]

export const dataTableEAN: TableData[] = [
    { caption: 'Item', fieldname: 'item' },
    { caption: 'EAN', fieldname: 'ean' }
]

export const dataTableCostoPromedio: TableData[] = [
    { caption: 'Mes', fieldname: 'mes' },
    { caption: 'Stock', fieldname: 'cantid', tipo: 'decimal' },
    { caption: 'Cos.Uni (S/)', fieldname: 'costo01', tipo: 'decimal' },
    { caption: 'Cos.Uni (US $)', fieldname: 'costo02', tipo: 'decimal' }
]

export const dataTableClasesArticulo: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'desclase' },
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'descodigo' }
]

export const dataTableStock: TableData[] = [
    { caption: 'ID', fieldname: 'codalm' },
    { caption: 'Almacén', fieldname: 'almacen' },
    { caption: 'Físico', fieldname: 'stockFisico', tipo: 'decimal', totalizable: true },
    { caption: 'Comprometido', fieldname: 'stockComprometido', tipo: 'decimal', totalizable: true },
    { caption: 'Disponible', fieldname: 'stockDisponible', tipo: 'decimal', totalizable: true },
    { caption: 'Por recibir orden de compra', fieldname: 'stockPorRecibir', tipo: 'decimal', totalizable: true },
    { caption: 'Por recibir importación', fieldname: 'stockImportacion', tipo: 'decimal', totalizable: true }
]

export const dataTableCotizacionesVentasArticulo: TableData[] = [
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Situación', fieldname: 'dessit' },
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Número', fieldname: 'numdoc' },
    { caption: 'Razón social', fieldname: 'razonc' },
    { caption: 'Almacén', fieldname: 'desalm' },
    { caption: 'Cant.', fieldname: 'cantid', tipo: 'decimal' },
    { caption: 'Inc. IGV', fieldname: 'incigv' },
    { caption: 'Pre. Uni. S/', fieldname: 'preunisol', tipo: 'decimal' },
    { caption: 'Pre. Uni. US$', fieldname: 'preunidol', tipo: 'decimal' },
    { caption: 'Desc. 1', fieldname: 'pordes1', tipo: 'decimal' },
    { caption: 'Desc. 2', fieldname: 'pordes2', tipo: 'decimal' },
    { caption: 'Desc. 3', fieldname: 'pordes3', tipo: 'decimal' },
    { caption: 'Desc. 4', fieldname: 'pordes4', tipo: 'decimal' },
    { caption: 'Total. S/', fieldname: 'pretotsol', tipo: 'decimal', totalizable: true },
    { caption: 'Total. US$', fieldname: 'pretotdol', tipo: 'decimal', totalizable: true }
]

export const dataTableComprasArticulo: TableData[] = [
    { caption: 'Ord. Serie', fieldname: 'serord' },
    { caption: 'Ord. Número', fieldname: 'nroord' },
    { caption: 'Motivo', fieldname: 'desmot' },
    { caption: 'Almacén', fieldname: 'desalm' },
    { caption: 'Cant.', fieldname: 'cantid', tipo: 'decimal', totalizable: true },
    { caption: 'Largo', fieldname: 'largo', tipo: 'decimal' },
    { caption: 'Cos. Uni. S/', fieldname: 'tcos01', tipo: 'decimal' },
    { caption: 'Cos. Uni. US$', fieldname: 'tcos02', tipo: 'decimal' },
    { caption: 'Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Locali', fieldname: 'locali' },
    { caption: 'Total S/', fieldname: 'costot01', tipo: 'decimal', totalizable: true },
    { caption: 'Total US$', fieldname: 'costot02', tipo: 'decimal', totalizable: true },
    { caption: 'Documento', fieldname: 'desdoc' },
    { caption: 'Emisión Ord.', fieldname: 'femisiord', tipo: 'fecha' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Cos. FOB Uni.', fieldname: 'cosfobuni', tipo: 'decimal' },
    { caption: 'Cos. FOB Total', fieldname: 'cosfobtot', tipo: 'decimal', totalizable: true },
    { caption: 'Moneda FOB', fieldname: 'tipmonord' },
    { caption: 'Nro. Interno', fieldname: 'numint' },
    { caption: 'Series O.C', fieldname: 'series_oc' },
    { caption: 'Número O.C', fieldname: 'numdoc_oc' }
]

export const dataTablePreciosProveedor: TableData[] = [
    { caption: 'Código', fieldname: 'codcli' },
    { caption: 'Razón social', fieldname: 'razonc' },
    { caption: 'RUC', fieldname: 'dident' },
    { caption: 'Unidad', fieldname: 'codund' },
    { caption: 'Moneda', fieldname: 'codmon' },
    { caption: 'Precio', fieldname: 'precio', tipo: 'decimal' },
    { caption: 'Desc. 1', fieldname: 'desc01', tipo: 'decimal' },
    { caption: 'Desc. 2', fieldname: 'desc02', tipo: 'decimal' },
    { caption: 'Desc. 3', fieldname: 'desc03', tipo: 'decimal' },
    { caption: 'Desc. 4', fieldname: 'desc04', tipo: 'decimal' },
    { caption: 'Inc. IGV', fieldname: 'incigv' },
    { caption: 'IGV', fieldname: 'porigv' },
    { caption: 'Actualizado', fieldname: 'factua', tipo: 'fecha' }
]

export const dataTableComprometido: TableData[] = [
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'F. Pactada', fieldname: 'fentreg', tipo: 'fecha' },
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Número', fieldname: 'numdoc' },
    { caption: 'Razón social', fieldname: 'razonc' },
    { caption: 'Pedido', fieldname: 'cantidad', tipo: 'decimal' },
    { caption: 'Entregado', fieldname: 'entrega', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo: 'decimal' },
    { caption: 'Unidad', fieldname: 'codund' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'T. Cambio', fieldname: 'tipcam', tipo: 'decimal', decimales: 3 },
    { caption: 'Pre. Uni. S/', fieldname: 'preunisol', tipo: 'decimal' },
    { caption: 'Pre. Uni. US$', fieldname: 'preunidol', tipo: 'decimal' }
]

export const dataTableDisponible: TableData[] = [
    { caption: 'O.Producción', fieldname: 'opnumdoc' },
    { caption: 'Saldo', fieldname: 'saldo', tipo: 'decimal' },
    { caption: 'Comprometido', fieldname: 'comprometido' },
    { caption: 'Disponible', fieldname: 'disponible' },
    { caption: 'Unidad', fieldname: 'coduni' },
    { caption: 'Largo', fieldname: 'largo' },
    { caption: 'F. Ingreso', fieldname: 'fingreso', tipo: 'fecha' },
    { caption: 'Etiqueta', fieldname: 'etiqueta' }
]

export const dataTablePorRecibir: TableData[] = [
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'F. Entrega', fieldname: 'fentreg', tipo: 'fecha' },
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Número', fieldname: 'numdoc' },
    { caption: 'Razón social', fieldname: 'razonc' },
    { caption: 'Pedido', fieldname: 'cantidad', tipo: 'decimal' },
    { caption: 'Entregado', fieldname: 'entrega', tipo: 'decimal' },
    { caption: 'Saldo', fieldname: 'saldo', tipo: 'decimal' },
    { caption: 'Unidad', fieldname: 'codund' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'T. Cambio', fieldname: 'tipcam', tipo: 'decimal', decimales: 3 },
    { caption: 'Cant.', fieldname: 'cantidad', tipo: 'decimal', totalizable: true },
    { caption: 'Pre. Uni. S/', fieldname: 'preunisol', tipo: 'decimal' },
    { caption: 'Pre. Uni. US$', fieldname: 'preunidol', tipo: 'decimal' },
    { caption: 'Total. S/', fieldname: 'pretotsol', tipo: 'decimal', totalizable: true },
    { caption: 'Total. US$', fieldname: 'pretotdol', tipo: 'decimal', totalizable: true }
]