import { CellRendered } from "ng-components-tsi"
import { formatDecimal } from "shared-tsi"
import { ESTADO_CAJA_LABEL, ESTADO_RENDICION_LABEL, ESTADOS_CAJA, ESTADOS_RENDICION } from "./constantes-contabilidad"

export const situacionesMap = {
    'A': "EMITIDA",
    'B': 'CONTABILIZADA',
    'J': 'ANULADA'
}

export const situacionesClass = {
    'A': "",
    'B': 'text-exito',
    'J': 'text-error'
}

export const situacionesCxPClass = {
    'A': "text-warning",
    'B': 'text-exito',
    'J': 'text-error'
}

export const situacionesContabilidadMap = {
    0: "LIBRE",
    1: "PROCESO",
    2: 'CONTABILIZADA',
    9: 'ANULADA'
}

export const situacionesContabilidadClass = {
    0: "",
    1: "",
    2: 'text-exito',
    9: 'text-error'
}

export const estadosFacturacionElectronica = {
    "NO_ENVIADO": 0,
    "ACEPTADO": 1,
    "RECHAZADO": 2,
    "OBSERVADO": 3,
    "DADO_DE_BAJA": 4,
    "TXT_GENERADO": 5
}

export const estadoFacturacionElectronicaMap = {
    0: "NO ENVIADO",
    1: "ACEPTADO",
    2: 'RECHAZADO',
    3: 'OBSERVADO',
    4: 'DADO DE BAJA',
    5: 'TXT GENERADO'
}

export const estadoCajaClass = {
    [ESTADOS_CAJA.EN_RENDICION]: 'text-alerta',
    [ESTADOS_CAJA.APROBADO]: 'text-exito',
    [ESTADOS_CAJA.DESAPROBADO]: 'text-error',
    [ESTADOS_CAJA.EN_SOLICITUD]: 'text-blue',
    [ESTADOS_CAJA.CONTABILIZADO]: 'text-exito'
}

export const estadoRendicionClass = {
    [ESTADOS_RENDICION.EN_REGISTRO]: 'text-alerta',
    [ESTADOS_RENDICION.POR_CONTABILIZAR_RENDICION]: 'text-exito',
    [ESTADOS_RENDICION.POR_CONTABILIZAR_COMPRAS]: 'text-blue',
    [ESTADOS_RENDICION.POR_APROBAR]: 'text-error',
    [ESTADOS_RENDICION.EN_PROCESO]: 'text-error',
    [ESTADOS_RENDICION.CONTABILIZADO]: 'text-exito'
}

export const mapSNIcon = {
    'S': "fas fa-check text-exito",
    'N': "fas fa-times text-error",
    '1': "fas fa-check text-exito",
    '0': "fas fa-times text-error",
    true: "fas fa-check text-exito",
    false: "fas fa-times text-error",
    'A': "fas fa-check text-exito",
    'I': "fas fa-times text-error",
    'default': 'fas fa-times text-error'
}

export const mapEstadoPlanilla = {
    'A': 'En espera',
    'B': 'Aprobado',
    'J': 'Desaprobado'
}

export const mapClassEstadoPlanilla = {
    'A': 'text-orange',
    'B': 'text-exito',
    'J': 'text-error'
}

export const mapClassEstadoPlanillaText = {
    'Aprobado': 'text-exito'
}

export const renderFacturacionElectronica: CellRendered = {
    matches: (col) => col == 'situacfe',
    render: (value) => { return { text: estadoFacturacionElectronicaMap[value], class: value == estadosFacturacionElectronica.NO_ENVIADO ? 'text-error' : '' } }
}

export const renderSituacContabilidad: CellRendered = {
    matches: (col) => col == 'situac',
    render: (value) => { return { text: situacionesContabilidadMap[value], class: situacionesContabilidadClass[value] } }
}

export const renderSituac: CellRendered = {
    matches: (col) => col == 'situac',
    render: (value) => { return { text: situacionesMap[value], class: situacionesClass[value] } }
}

export const renderSire: CellRendered = {
    matches: (col) => col == 'swsire',
    render: (value) => { return { icon: mapSNIcon[value], text: value } }
}

export const renderEstadoCajaChica = (isRendicion: boolean = false, column: string = 'aprobado'): CellRendered => {
    return {
        matches: (col) => col == column,
        render: (value) => {
            return {
                text: isRendicion
                    ? ESTADO_RENDICION_LABEL[value]?.replaceAll('_', ' ')
                    : ESTADO_CAJA_LABEL[value]?.replaceAll('_', ' '),
                class: isRendicion
                    ? estadoRendicionClass[value]
                    : estadoCajaClass[value]
            }
        }
    }
}

export function createRenderEstadoCajaChica(colName: string): CellRendered {
    return {
        matches: (col) => col == colName,
        render: (value) => ({ text: ESTADO_CAJA_LABEL[value]?.replaceAll('_', ' '), class: estadoCajaClass[value] })
    }
}

export const renderEstado: CellRendered = {
    matches: (col) => col == 'situacda',
    render: (value) => { return { text: mapEstadoPlanilla[value], class: mapClassEstadoPlanilla[value] } }
}

export const renderEstadoText: CellRendered = {
    matches: (col) => col == 'situacdanombre',
    render: (value) => { return { text: value, class: mapClassEstadoPlanillaText[value] } }
}

export const renderActivoDinamico = (campos: string[]): CellRendered => ({
    matches: (col) => campos.includes(col),
    render: (value) => ({ icon: mapSNIcon[value ?? 'default'] })
})

export const renderNegativo = (campos: string[]): CellRendered => ({
    matches: (col) => campos.includes(col),
    render: (value) => ({ class: (value ?? 0) < 0 ? 'text-error d-block text-end' : 'd-block text-end', text: formatDecimal(value, '1.2-2') })
})

export const renderActivoPredeterminado: CellRendered = {
    matches: (col) => col == 'predeterminado' || col == 'activo' || col == 'swacti' || col == 'defaul',
    render: (value) => { return ({ icon: mapSNIcon[value ?? 'default'] }) }
}

export const renderMantenimientoArticulo: CellRendered = {
    matches: (col) => col == 'codcla9',
    render: (value) => { return ({ icon: mapSNIcon[value ?? 'default'] }) }
}

export const renderListaPrecioArticulo: CellRendered = {
    matches: (col) => col == 'modpre' || col == 'incigv',
    render: (value) => { return ({ icon: mapSNIcon[value ?? 'default'] }) }
}

export const renderMantenimientoSubcentroCosto: CellRendered = {
    matches: (col) => col == 'clase_01',
    render: (value) => { return ({ icon: mapSNIcon[value ?? 'default'] }) }
}

export const renderClaseCliente: CellRendered = {
    matches: (col) => col == 'secuen' || col == 'obliga' || col == 'situac' || col == 'inccert',
    render: (value) => { return ({ icon: mapSNIcon[value ?? 'default'] }) }
}

export const renderCodigoCliente: CellRendered = {
    matches: (col) => col == 'situac' || col == 'swdefaul',
    render: (value) => { return ({ icon: mapSNIcon[value ?? 'default'] }) }
}

export const renderMantenimientoCliente: CellRendered = {
    matches: (col) => col == 'clase_01' || col == 'codcla01',
    render: (value) => { return ({ icon: mapSNIcon[value ?? 'default'] }) }
}

const iconPlanCuentas = ['imputa', 'balance', 'ccosto', 'destino', 'situac']
export const renderMantenimientoPlanCuentas: CellRendered = {
    matches: (col) => iconPlanCuentas.includes(col),
    render: (value) => { return ({ icon: mapSNIcon[value ?? 'default'] }) }
}

export const renderProveedorClaseArticulo: CellRendered = {
    matches: (col) => col == 'clase', render: (value) => {
        const map = {
            1: 'Calidad',
            2: 'Color'
        }
        return ({ text: map[value] ?? 'Desconocido' })
    }
}

export const renderDecimal = (campos: string[], decimal: number = 2): CellRendered => ({
    matches: (col) => campos.includes(col),
    render: (value) => {
        const dec = decimal ?? 2
        const format = `1.${dec}-${dec}`
        return { class: 'd-block text-end', text: value == null || value == 0 ? '--' : formatDecimal(value, format) ?? '--' }
    }
})