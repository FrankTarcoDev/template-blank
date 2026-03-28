import { ARCHIVOS_TYPE } from "@archivos/shared/utils/constantes-mantenimientos"

const mapTitleMantenimiento = {
    [ARCHIVOS_TYPE.CLIENTE]: 'Mantenimiento de clientes',
    [ARCHIVOS_TYPE.PROVEEDOR]: 'Mantenimiento de proveedores',
    [ARCHIVOS_TYPE.CONTACTOS]: 'Mantenimiento de contactos'
}

const mapKeyMantenimiento = {
    [ARCHIVOS_TYPE.CLIENTE]: 'codcli',
    [ARCHIVOS_TYPE.PROVEEDOR]: 'codpro',
    [ARCHIVOS_TYPE.CONTACTOS]: 'codcont'
}

const mapTitleMobile = {
    [ARCHIVOS_TYPE.CLIENTE]: 'Cliente',
    [ARCHIVOS_TYPE.PROVEEDOR]: 'Proveedor',
    [ARCHIVOS_TYPE.CONTACTOS]: 'Contacto'
}

export function getTitleMantenimiento(usecase: ARCHIVOS_TYPE): string {
    return mapTitleMantenimiento[usecase]
}

export function getKeyMantenimiento(usecase: ARCHIVOS_TYPE): string {
    return mapKeyMantenimiento[usecase]
}

export function getTitleMobileMantenimiento(usecase: ARCHIVOS_TYPE): string {
    return mapTitleMobile[usecase]
}