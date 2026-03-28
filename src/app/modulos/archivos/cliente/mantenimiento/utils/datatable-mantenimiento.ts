import { ARCHIVOS_TYPE } from "@archivos/shared/utils/constantes-mantenimientos";
import { TableData } from "ng-components-tsi";

const dataTableMantenimientoCliente: TableData[] = [
    { caption: 'Código', fieldname: 'codcli' },
    { caption: 'Razón social', fieldname: 'razonc', swmobile: true },
    { caption: 'Nombres', fieldname: 'nombresCompletos', swmobile: true },
    { caption: 'Documento', fieldname: 'tidentcomplete', swmobile: true },
    { caption: 'Activo', fieldname: 'clase_01', tipo: 'cell-render', swmobile: true }
]

const dataTableMantenimientoProveedor: TableData[] = [
    { caption: 'Código', fieldname: 'codpro' },
    { caption: 'Razón social', fieldname: 'razonc', swmobile: true },
    { caption: 'Activo', fieldname: 'codcla01', tipo: 'cell-render', swmobile: true }
]

const dataTableMantenimientoContacto: TableData[] = [
    { caption: 'Código', fieldname: 'codcont' },
    { caption: 'Nombre', fieldname: 'nomcont', swmobile: true },
    { caption: 'Email', fieldname: 'email', swmobile: true },
    { caption: 'Cargo', fieldname: 'cargo', swmobile: true },
    { caption: 'Teléfono', fieldname: 'telefono', swmobile: true },
    { caption: 'Activo', fieldname: 'swacti', tipo: 'cell-render', swmobile: true }
]

const mapTableHeader = {
    [ARCHIVOS_TYPE.CLIENTE]: dataTableMantenimientoCliente,
    [ARCHIVOS_TYPE.PROVEEDOR]: dataTableMantenimientoProveedor,
    [ARCHIVOS_TYPE.CONTACTOS]: dataTableMantenimientoContacto
}

export function getTableHeaderCliente(usecase: ARCHIVOS_TYPE): TableData[] {
    return mapTableHeader[usecase]
}