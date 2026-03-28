import { computed, WritableSignal } from "@angular/core";
import { NgbModalRef } from "@ng-bootstrap/ng-bootstrap";
import { AlertErrorService, handleResource, ToastService } from "ng-components-tsi";
import { Observable } from "rxjs";
import { allMesesObj, downloadDocument, formatDate, validaArray, validarVacioAndNull } from "shared-tsi";

export function createDay(periodo: number, mes: number, day?: number) {
    const today = new Date().getDate();
    const desiredDay = day ?? today;

    const lastDayOfMonth = new Date(periodo, mes, 0).getDate();
    const safeDay = Math.min(desiredDay, lastDayOfMonth);

    const date = new Date(periodo, mes - 1, safeDay);
    return formatDate(date);
}
export function validaLista(
    toast: ToastService,
    lista: any[],
    valor: any,
    nombreLista: string,
    key?: string,
    error?: boolean
): boolean {
    if (valor == -1) return true

    if (!validarVacioAndNull(valor)) {
        if (error) {
            toast.error('Error', `Debe seleccionar un valor de ${nombreLista}.`)
            return false
        }
        toast.warning('Advertencia', `Debe seleccionar un valor de ${nombreLista}.`)
        return false
    }

    const existe = key
        ? lista.some(item => item[key] == valor)
        : lista.includes(valor)

    if (!existe) {
        if (error) {
            toast.error('Error', `El código de  ${nombreLista} no existe.`)
            return false
        }
        toast.warning('Advertencia', `El código de  ${nombreLista} no existe.`)
        return false
    }

    return true
}

// export const extractList = (data: any, key: string) => {
//     if (!data) return
//     if (validaArray(data[key])) {
//         return data[key]
//     }
//     return []
// }


export function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => {
            const base64 = (reader.result as string).split(',')[1]
            resolve(base64)
        }
        reader.onerror = error => reject(error)
    })
}


export const downloadDocumentv2 = (data: any, title: string) => {
    const bytes = Uint8Array.from(atob(data.object), c => c.charCodeAt(0));
    const blob = new Blob([bytes], { type: 'application/vnd.ms-excel' });
    downloadDocument(blob, title)
}

export function tsiResource<T>(request: () => Observable<T>) {
    const res = handleResource(request)
    const loading = computed(() => res.isLoading())
    const error = computed(() => res.error())
    const success = computed(() =>
        !res.isLoading() && !res.error() && res.value() !== undefined
    )
    return {
        resource: res,
        data: computed(() => res.value() ?? []),
        loading,
        error,
        success
    }
}

export const errorPromise = (error: any) => ({ ok: false, error })

export const successPromise = (result?: any) => ({ ok: true, result })

