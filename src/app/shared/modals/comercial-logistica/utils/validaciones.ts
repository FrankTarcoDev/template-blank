import { ToastService, validaFecha, validaLista, validaPeriodo } from "ng-components-tsi"
import { ConsultaKardexArticuloFiltro } from "../models/consulta-kardex-articulo-filtro"
import { validarVacioAndNull } from "shared-tsi"
import { ConsultaEtiquetasFiltro } from "../models/consulta-etiquetas-filtro"

export function validationConsultKardexArticulo(
    toast: ToastService,
    sender: ConsultaKardexArticuloFiltro,
    listas: {
        inventariosList: any[]
        almacenesList: any[]
    }
): boolean {
    const { tipinv, codalm, periodo } = sender
    if (!validaPeriodo(toast, periodo)) return false
    if (!validaLista(toast, listas.inventariosList, tipinv, 'inventario', 'tipinv')) return false
    if (!validaLista(toast, listas.almacenesList, codalm, 'almacen', 'codalm')) return false
    return true
}

export function validationConsultEtiquetasResumida(
    toast: ToastService,
    tipinv: number,
    desart: string,
    listas: {
        inventariosList: any[]
    }
): boolean {
    if (!validarVacioAndNull(desart)) { toast.warning('Advertencia', 'Debe ingresar una descripción de etiqueta.'); return false }
    if (!validaLista(toast, listas.inventariosList, tipinv, 'inventario', 'tipinv')) return false
    return true
}

export function validationConsultEtiqueta(
    toast: ToastService,
    sender: ConsultaEtiquetasFiltro,
    listas: {
        inventariosList: any[]
        almacenesList: any[]
        lstUbicaciones: any[]
    }
): boolean {
    const { tipinv, codalm, ubica, fdesde, fhasta } = sender
    if (!validaLista(toast, listas.inventariosList, tipinv, 'inventario', 'tipinv')) return false
    if (!validaLista(toast, listas.almacenesList, codalm, 'almacen', 'codalm')) return false
    if (!validaLista(toast, listas.lstUbicaciones, ubica, 'ubicación', 'ubica')) return false
    if ((fdesde || fhasta) && !validaFecha(toast, fdesde, fhasta)) return false
    return true
}