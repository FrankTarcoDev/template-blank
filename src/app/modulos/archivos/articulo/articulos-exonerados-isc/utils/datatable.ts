import { TableData } from "ng-components-tsi"

export const dataTableArticulosExonerados: TableData[] = [
    { caption: 'Código', fieldname: 'codart' },
    { caption: 'Artículo', fieldname: 'descodart' },
    { caption: 'Tipo de inventario', fieldname: 'tipinv' },
    { caption: 'Sucursal', fieldname: 'codsuc' }
]

export const dataTableArticulosIsc: TableData[] = [
    { caption: 'Código', fieldname: 'codart' },
    { caption: 'Artículo', fieldname: 'desart' },
    { caption: 'Unidad', fieldname: 'coduni' },
    { caption: 'Tipo ISC', fieldname: 'tipoISC' },
    { caption: 'Moneda', fieldname: 'codmon' },
    { caption: 'Porcentaje', fieldname: 'valor', tipo: 'decimal' }
]

export const dataTableArticulosMasivo: TableData[] = [
    { caption: 'Código', fieldname: 'codart' },
    { caption: 'Artículo', fieldname: 'descri' },
    { caption: 'Unidad', fieldname: 'coduni' }
]

export const dataTableArticulosDetalleMasivo = [
    { caption: 'I.T.', fieldname: 'positi', visible: true },
    { caption: 'Código', fieldname: 'codart', visible: true },
    { caption: 'Artículo', fieldname: 'desart', visible: true },
    { caption: 'Unidad', fieldname: 'coduni', visible: true },
    { caption: 'Moneda', fieldname: 'codmon', visible: true },
    { caption: 'Tipo ISC', fieldname: 'tipisc', width: 250, tipo: 'input-select', keyCodigo: 'codigo', keyDescri: 'descri', visible: true },
    { caption: 'Valor', fieldname: 'valor', width: 150, tipo: 'input-decimal', pipe: '1.2-2', visible: true }
]

export const dataTableMaestroArticulos: TableData[] = [
    { caption: 'Código de artículo', fieldname: 'codart' },
    { caption: 'Descripción de artículo', fieldname: 'desart' },
    { caption: 'Unidad', fieldname: 'coduni' },
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'claseDesc' },
    { caption: 'Código de clase', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'codigoDesc' }
]