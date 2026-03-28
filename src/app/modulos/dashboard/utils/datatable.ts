import { CONSTANTES_DASH_LOGISTICA, GUIAS } from "@dashboard/features/md-dash-logistica/md-dash-logistica.component"
import { CONSTANTES_DASH_OBLIGACIONES } from "@dashboard/features/md-dash-provision-obligaciones/md-dash-provision-obligaciones.component"
import { CONSTANTES_DASH_RENDICIONES } from "@dashboard/features/md-dash-rendiciones/md-dash-rendiciones.component"
import { TableData } from "ng-components-tsi"

export const datatableDashLogistica = (usecase: string): TableData[] => [
    { caption: '#Interno', fieldname: 'numint' },
    { caption: 'Comprobante', fieldname: 'comprobante', swmobile: true },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    ...(usecase == CONSTANTES_DASH_LOGISTICA.OC_POR_PAGAR.key ? [{ caption: 'Estado', fieldname: 'situacdanombre', tipo: 'cell-render' as const, swmobile: true }] : []),
    { caption: 'Motivo', fieldname: 'desmot', swmobile: true },
    ...(!GUIAS.includes(usecase) ? [{ caption: 'Área', fieldname: 'desarea', swmobile: true }] : []),
    { caption: 'Cliente', fieldname: 'codcli', swmobile: true },
    { caption: 'Razón social', fieldname: 'razonc', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true },
    { caption: 'Importe', fieldname: 'preven', tipo: 'decimal', swmobile: true }
]

export const datatableDashProvisionObligaciones = (usecase: string): TableData[] => [
    { caption: 'Planilla', fieldname: 'planilla', swmobile: true },
    { caption: 'Fecha', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    { caption: 'Razón social', fieldname: 'razonc', swmobile: true },
    { caption: 'Situación', fieldname: 'situac', tipo: 'cell-render', swmobile: true },
    ...(usecase == CONSTANTES_DASH_OBLIGACIONES.POR_APROBAR.key ? [{ caption: 'Encargado de Aprobación', fieldname: 'nomuaprob', swmobile: true }] : []),
    { caption: 'Estado', fieldname: 'situacda', tipo: 'cell-render', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep', swmobile: true },
    { caption: 'Moneda', fieldname: 'tipmon', swmobile: true }
]

export const datatableDashRendiciones = (usecase: string): TableData[] => [
    { caption: 'Numint', fieldname: 'numint', swmobile: true },
    { caption: 'Planilla', fieldname: 'planilla', swmobile: true },
    { caption: 'Fecha', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
    { caption: 'Personal', fieldname: 'personal', swmobile: true },
    { caption: 'Situación', fieldname: 'situac', tipo: 'cell-render', swmobile: true },
    ...(usecase == CONSTANTES_DASH_RENDICIONES.RENDICION_POR_APROBAR.key ? [{ caption: 'Encargado de Aprobación', fieldname: 'nomuaprob', swmobile: true }] : []),
    { caption: 'Estado', fieldname: 'aprobado', tipo: 'cell-render', swmobile: true },
    { caption: 'Concepto', fieldname: 'concep', swmobile: true },
    { caption: 'Moneda', fieldname: 'moneda', swmobile: true },
    ...(usecase == CONSTANTES_DASH_RENDICIONES.RENDICION_POR_PAGAR.key ? [{ caption: 'Saldo', fieldname: 'saldo', tipo: 'cell-render' as const, swmobile: true }] : [])
]