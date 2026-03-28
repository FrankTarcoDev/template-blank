import { ToastService, validaFecha, validaLista, validaPeriodo } from 'ng-components-tsi'
import { EtiquetasActivasClasesFiltro, GuiaRemisionCanjeadasTransitoFiltro, IngresoSalidaMotivosPorMotivoFiltro, ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro, StockMensualFamiliaKardexUnidadesFisicasFiltro, ValorizacionInventariosKardexFiltro } from '../models/reportes-logistica-filtro.model'

export function validationEtiquetasActivasClases(
    toast: ToastService,
    sender: EtiquetasActivasClasesFiltro,
    listas: {
        inventariosList: any[]
        almacenesList: any[]
        ubicacionesList: any[]
    }
): boolean {
    const { tipinv, codalm, ubica } = sender

    if (!validaLista(toast, listas.inventariosList, tipinv, 'tipo de inventario', 'tipinv')) return false
    if (!validaLista(toast, listas.almacenesList, codalm, 'almacén', 'codalm')) return false
    if (!validaLista(toast, listas.ubicacionesList, ubica, 'ubicación', 'ubica')) return false

    return true
}


export function validationGuiaRemisionCanjeadasTransito(
    toast: ToastService,
    sender: GuiaRemisionCanjeadasTransitoFiltro,
    listas: {
        sucursalesList: any[]
        inventariosList: any[]
    },
    validateListas: boolean
): boolean {
    const { fdesde, fhasta, codsuc, tipinv } = sender

    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (validateListas) {
        if (!validaLista(toast, listas.sucursalesList, codsuc, 'sucursal', 'codsuc')) return false
        if (!validaLista(toast, listas.inventariosList, tipinv, 'tipo de inventario', 'tipinv')) return false

    }

    return true
}


export function validationIngresosSalidasMotivo(
    toast: ToastService,
    sender: IngresoSalidaMotivosPorMotivoFiltro,
    listas: {
        inventariosList: any[]
        lstDocumentos: any[]
        motivosList: any[]
        almacenesList: any[]
    }
): boolean {
    const { fdesde, fhasta, tipinv, tipdoc, codmot, codalm } = sender

    if (!validaFecha(toast, fdesde, fhasta)) return false
    if (!validaLista(toast, listas.inventariosList, tipinv, 'tipo de inventario', 'tipinv')) return false
    if (!validaLista(toast, listas.lstDocumentos, tipdoc, 'tipo de documento', 'tipdoc')) return false
    if (!validaLista(toast, listas.motivosList, codmot, 'motivo', 'codmot')) return false
    if (!validaLista(toast, listas.almacenesList, codalm, 'almacén', 'codalm')) return false

    return true
}


export function validationResumenIngresosSalidaMotivosStockValorizadoAlmacen(
    toast: ToastService,
    sender: ResumenIngresoSalidaMotivosStockValorizadoAlmacenFiltro,
    listas: {
        inventariosList: any[]
        almacenesList: any[]
    }
): boolean {
    const { periodo, tipinv, codalm } = sender

    if (!validaPeriodo(toast, periodo)) return false
    if (!validaLista(toast, listas.inventariosList, tipinv, 'tipo de inventario', 'tipinv')) return false
    if (!validaLista(toast, listas.almacenesList, codalm, 'almacén', 'codalm')) return false

    return true
}


export function validationStockMensualFamiliaKardexUnidadesFisicasValorizado(
    toast: ToastService,
    sender: StockMensualFamiliaKardexUnidadesFisicasFiltro,
    listas: {
        inventariosList: any[]
        almacenesList: any[]
        clasesInventariosList: any[]
        codigosClases1List: any[]
        codigosClases2List: any[]
    },
    validateAlmacen: boolean,
    disabledCodigo01: boolean,
    disabledCodigo02: boolean
): boolean {
    const { periodo, tipinv, codalm, incclase, clase1, clase2, claseCodigo1, claseCodigo2 } = sender

    if (!validaPeriodo(toast, periodo)) return false
    if (!validaLista(toast, listas.inventariosList, tipinv, 'tipo de inventario', 'tipinv')) return false
    if (validateAlmacen) {
        if (!validaLista(toast, listas.almacenesList, codalm, 'almacén', 'codalm')) return false
    }

    if (incclase == 'S') {
        if (!validaLista(toast, listas.clasesInventariosList, clase1, 'primera clase', 'clase')) return false
        if (!validaLista(toast, listas.clasesInventariosList, clase2, 'segunda clase', 'clase')) return false
        if (!disabledCodigo01) {
            if (!validaLista(toast, listas.codigosClases1List, claseCodigo1, 'primer código', 'codigo')) return false
        }
        if (!disabledCodigo02) {
            if (!validaLista(toast, listas.codigosClases2List, claseCodigo2, 'segundo código', 'codigo')) return false
        }
    }

    return true
}


export function validationValorizacionInventarioKardex(
    toast: ToastService,
    sender: ValorizacionInventariosKardexFiltro
): boolean {
    const { fdesde, fhasta } = sender

    if (!validaFecha(toast, fdesde, fhasta)) return false

    return true
}