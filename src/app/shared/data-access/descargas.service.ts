import { inject, Injectable } from '@angular/core';
import { downloadDocument, errorImpresion, printPDF } from '../../adapters/impresion-adapter';
import { DocumentosAdjuntosService } from './documentos-adjuntos.service';
import { ToastService } from 'ng-components-tsi';
import { DocumentosPendientesService } from '../../modulos/cuenta-por-cobrar/consultas/documentos/data-access/documentos-pendientes.service';
import { DocumentosPendientesFiltro } from '../../modulos/cuenta-por-cobrar/consultas/documentos/models/documentos-pendientes-filtro';

@Injectable({
    providedIn: 'root'
})

export class DescargasService {

    //\\ GENERAL
    private adjuntoService = inject(DocumentosAdjuntosService)

    //\\RECURSOS
    private toast = inject(ToastService)

    //\\ GENERAL

    //-----> DOCUMENTOS ADJUNTOS
    manejarAdjuntoCab(id: number, tipdoc: number, numint: number, nombre?: string) {
        this.adjuntoService.getAdjuntoDocumentoCab(id, tipdoc, numint).subscribe({
            next: (res: Blob) => {
                if (nombre) {
                    downloadDocument(res, nombre)
                    return
                }
                printPDF(res)
            },
            error: (err) => {
                errorImpresion(err.error, result => {
                    this.toast.warning('Advertencia', result)
                })
            }
        })
    }

    manejarAdjuntoCompr010(id: number, tipo: number, docu: number, nombre?: string) {
        this.adjuntoService.getAdjuntoCompr010(id, tipo, docu).subscribe({
            next: (res: Blob) => {
                if (nombre) {
                    downloadDocument(res, nombre)
                    return
                }
                printPDF(res)
            },
            error: (err) => {
                errorImpresion(err.error, result => {
                    this.toast.warning('Advertencia', result)
                })
            }
        })
    }

    manejarAdjuntoPlanilla(id: number, libro: string, periodo: number, mes: number, asiento: number, isPagar: boolean, nombre?: string) {
        this.adjuntoService.getAdjuntoPlanilla(id, libro, periodo, mes, asiento, isPagar).subscribe({
            next: (res: Blob) => {
                if (nombre) {
                    downloadDocument(res, nombre)
                    return
                }
                printPDF(res)
            },
            error: (err) => {
                errorImpresion(err.error, result => {
                    this.toast.warning('Advertencia', result)
                })
            }
        })
    }

    manejarAdjuntoCliente(id: number, tipcli: string, codcli: string, nombre?: string) {
        this.adjuntoService.getAdjuntoCliente(id, tipcli, codcli).subscribe({
            next: (res: Blob) => {
                if (nombre) {
                    downloadDocument(res, nombre)
                    return
                }
                printPDF(res)
            },
            error: (err) => {
                errorImpresion(err.error, result => {
                    this.toast.warning('Advertencia', result)
                })
            }
        })
    }

    manejarAdjuntoArticulo(id: number, tipinv: number, codart: string, nombre?: string) {
        this.adjuntoService.getAdjuntoArticulo(id, tipinv, codart).subscribe({
            next: (res: Blob) => {
                if (nombre) {
                    downloadDocument(res, nombre)
                    return
                }
                printPDF(res)
            },
            error: (err) => {
                errorImpresion(err.error, result => {
                    this.toast.warning('Advertencia', result)
                })
            }
        })
    }
}