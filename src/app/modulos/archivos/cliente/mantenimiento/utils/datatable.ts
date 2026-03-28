import { TableData } from "ng-components-tsi"

export const dataTableClaseCliente: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'desclase' },
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'descodigo' }
]

export const dataTableContactoCliente: TableData[] = [
    { caption: 'Código', fieldname: 'codcont' },
    { caption: 'Contacto', fieldname: 'nomcont' },
    { caption: 'Cargo', fieldname: 'cargo' },
    { caption: 'Email', fieldname: 'correo' },
    { caption: 'Teléfono', fieldname: 'telefono' },
    { caption: 'Activo', fieldname: 'activo', tipo: 'cell-render' }
]

export const dataTableCondicionesPagoCliente: TableData[] = [
    { caption: 'Clase', fieldname: 'codpag' },
    { caption: 'Descripción', fieldname: 'despag' },
    { caption: 'Predeterminado', fieldname: 'predeterminado', tipo: 'cell-render' },
    { caption: 'Activo', fieldname: 'activo', tipo: 'cell-render' }
]

export const dataTableDireccionesCliente: TableData[] = [
    { caption: 'Código', fieldname: 'codenv' },
    { caption: 'Almacén', fieldname: 'descri' },
    { caption: 'Dirección 1', fieldname: 'direc1' },
    { caption: 'Dirección 2', fieldname: 'direc2' },
    { caption: 'Activo', fieldname: 'swacti', tipo: 'cell-render' }
]

export const dataTableBancosCliente: TableData[] = [
    { caption: 'Entidad financiera', fieldname: 'desban' },
    { caption: 'Tipo cuenta EEFF', fieldname: 'descta' },
    { caption: 'Moneda', fieldname: 'tipmon' },
    { caption: 'Cuenta', fieldname: 'cuenta' }
]

export const dataTableVentasCliente: TableData[] = [
    { caption: 'F.Emisión', fieldname: 'femisi', tipo: 'fecha' },
    { caption: 'Situación', fieldname: 'dessit' },
    { caption: 'Serie', fieldname: 'series' },
    { caption: 'Número', fieldname: 'numdoc' },
    { caption: 'Razón social', fieldname: 'razonc' },
    { caption: 'Almacén', fieldname: 'desalm' },
    { caption: 'Cod.Articulo', fieldname: 'codart' },
    { caption: 'Desc. Articulo', fieldname: 'desart' },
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
