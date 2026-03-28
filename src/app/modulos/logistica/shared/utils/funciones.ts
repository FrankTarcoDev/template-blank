import { Clase } from "@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model"
import { ClaseCabecera } from "ng-components-tsi"

export function buildClasesDefecto(clases: Partial<ClaseCabecera>[] | null | undefined): Clase[] {
    if (!clases || clases.length == 0) return []
    return clases.map(item => ({
        clase: item.clase!,
        codigo: '',
        descodigo: '',
        vreal: null,
        vstrg: '',
        vchar: '',
        vdate: null,
        vtime: '',
        ventero: null,
        vglosa: ''
    }))
}

export const handleByCodigo = <T extends Record<string, any>>(
    lista: T[],
    codigo: number,
    keyCodigo: keyof T,
    signalNombre: { set: (value: string) => void },
    signalDisabled: { set: (value: boolean) => void },
    keyDescripcion: keyof T = 'descri' as keyof T
): void => {
    const encontrado = (lista ?? []).find(item => item[keyCodigo] === codigo)
    if (!encontrado) return

    signalNombre.set(String(encontrado[keyDescripcion]))
    signalDisabled.set(true)
}

export function handleReferenciaContableByCodigo<T>(
    codigo: number,
    recursos: T[] | null | undefined,
    handleFn: (lista: T[], codigo: number) => void,
    obtenerDescripcionFn: () => string | null,
    campo: 'destra' | 'desveh',
    dataSender: { update: (fn: (data: any) => any) => void }
) {
    handleFn(recursos ?? [], codigo)
    const descripcion = obtenerDescripcionFn()
    dataSender.update(data => ({
        ...data,
        referenciaContable: {
            ...data.referenciaContable,
            [campo]: descripcion
        }
    }))
}

