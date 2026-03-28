import { inject, Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CuentaPagarResponse } from '@cuentas-pagar/planilla/planilla-shared/models/cuenta-pagar-response.model';
import { PlanillaCxcResponse } from '@cuentas-cobrar/planilla-shared/models/planilla-cxc.response';
import { configModal } from 'ng-components-tsi';

@Injectable({
  providedIn: 'root'
})

export class DocumentosAdjuntosActionService {

  private modalService = inject(NgbModal)

  async openAdjuntosCab(tipdoc: number, numint: number, emitirRefresh?: () => void) {
    const {MdDocumentosAdjuntosComponent} = await import('@shared/modals/general/features/md-documentos-adjuntos/md-documentos-adjuntos.component')
    const _modal = this.modalService.open(MdDocumentosAdjuntosComponent, configModal('lg'))
    _modal.componentInstance.tipdoc.set(tipdoc)
    _modal.componentInstance.numint.set(numint)
    _modal.componentInstance.emitirCerrar.subscribe(() => {
      _modal.close()
    })
    if (emitirRefresh) {
      _modal.componentInstance.emitirUpload.subscribe(() => {
        emitirRefresh()
      })
    }
  }

  async openAdjuntosCxp(data: CuentaPagarResponse, emitirRefresh?: () => void) {
    const { libro, periodo, mes, secuencia } = data
    const {MdDocumentosAdjuntosComponent} = await import('@shared/modals/general/features/md-documentos-adjuntos/md-documentos-adjuntos.component')
    const _modal = this.modalService.open(MdDocumentosAdjuntosComponent, configModal('lg'))
    _modal.componentInstance.typeAdjunto.set('cxp')
    _modal.componentInstance.libro.set(libro)
    _modal.componentInstance.periodo.set(periodo)
    _modal.componentInstance.mes.set(mes)
    _modal.componentInstance.asiento.set(secuencia)
    _modal.componentInstance.emitirCerrar.subscribe(() => {
      _modal.close()
    })
    if (emitirRefresh) {
      _modal.componentInstance.emitirUpload.subscribe(() => {
        emitirRefresh()
      })
    }
  }

  async openAdjuntosCxc(data: PlanillaCxcResponse, emitirRefresh?: () => void) {
    const { libro, periodo, mes, secuencia } = data
    const {MdDocumentosAdjuntosComponent} = await import('@shared/modals/general/features/md-documentos-adjuntos/md-documentos-adjuntos.component')
    const _modal = this.modalService.open(MdDocumentosAdjuntosComponent, configModal('lg'))
    _modal.componentInstance.typeAdjunto.set('cxc')
    _modal.componentInstance.libro.set(libro)
    _modal.componentInstance.periodo.set(periodo)
    _modal.componentInstance.mes.set(mes)
    _modal.componentInstance.asiento.set(secuencia)
    _modal.componentInstance.emitirCerrar.subscribe(() => {
      _modal.close()
    })
    if (emitirRefresh) {
      _modal.componentInstance.emitirUpload.subscribe(() => {
        emitirRefresh()
      })
    }
  }

  async openAdjuntosCompr010(tipo: number, docume: number, emitirRefresh?: () => void) {
    const {MdDocumentosAdjuntosComponent} = await import('@shared/modals/general/features/md-documentos-adjuntos/md-documentos-adjuntos.component')
    const _modal = this.modalService.open(MdDocumentosAdjuntosComponent, configModal('lg'))
    _modal.componentInstance.typeAdjunto.set('compr010')
    _modal.componentInstance.tipdoc.set(tipo)
    _modal.componentInstance.tipo.set(tipo)
    _modal.componentInstance.docu.set(docume)
    _modal.componentInstance.emitirCerrar.subscribe(() => {
      _modal.close()
    })
    if (emitirRefresh) {
      _modal.componentInstance.emitirUpload.subscribe(() => {
        emitirRefresh()
      })
    }
  }
}
