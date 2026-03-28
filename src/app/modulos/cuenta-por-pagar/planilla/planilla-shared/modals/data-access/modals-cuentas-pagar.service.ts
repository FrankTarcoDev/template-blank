import { inject, Injectable } from '@angular/core';
import { FlujoCajaService } from '@configuracion/flujo-caja/data-access/flujo-caja.service';
import { ADD_USECASE_VARIOS, ConfigRegistroDocumentoDocV } from '@cuentas-pagar/planilla/planilla-shared/modals/feature/md-registro-documento-doc-v/md-registro-documento-doc-v';
import { CabeceraPlanilla, DetalleCuentaPagar, DetalleDeposito } from '@cuentas-pagar/planilla/planilla-shared/models/cuenta-cobrar-pagar.request';
import { CuentaPagarResponse } from '@cuentas-pagar/planilla/planilla-shared/models/cuenta-pagar-response.model';
import { HeaderDataSender } from '@cuentas-pagar/planilla/planilla-shared/models/data-sender';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { configModal, handleModal, handleModalReturn, ToastService } from 'ng-components-tsi';
import { mapDocVariosToOperaciones } from '@cuentas-cobrar/planilla-shared/modals/features/md-flujo-caja/helper/flujo-caja-mappers';

@Injectable({
  providedIn: 'root'
})
export class ModalsCuentasPagarService {

  private modalService = inject(NgbModal)
  private flujoCajaService = inject(FlujoCajaService)
  private readonly toast = inject(ToastService)

  async openModalCxP(data: HeaderDataSender, key: string, fn: (data: any) => void) {
    const { MdBuscarDocumento } = await import('../feature/md-buscar-documento/md-buscar-documento');
    const _modalRef = this.modalService.open(MdBuscarDocumento, configModal('md'));
    const nuevaData = { ...data }
    _modalRef.componentInstance.sender = nuevaData
    _modalRef.componentInstance.key = key
    handleModal(_modalRef, (result: any) => fn(result))
  }

  async openFlujoCaja(detalle: any[], depositos: DetalleDeposito[], planilla: CabeceraPlanilla, fn: () => void, key, viewButtonGenerate: boolean = true, coduser: string = '') {
    const { MdFlujoCajaComponent } = await import('@cuentas-cobrar/planilla-shared/modals/features/md-flujo-caja/md-flujo-caja.component')
    const _modalRef = this.modalService.open(MdFlujoCajaComponent, configModal('lg'))
    _modalRef.componentInstance.detalle = detalle
    _modalRef.componentInstance.depositos = depositos
    _modalRef.componentInstance.planilla = planilla
    _modalRef.componentInstance.keyPlanilla.set(key)

    _modalRef.componentInstance.viewButtonGenerate.set(viewButtonGenerate)
    if (!viewButtonGenerate) {
      const operacion = mapDocVariosToOperaciones(planilla, detalle, coduser)
      _modalRef.componentInstance.operaciones.set(operacion)
    }
    _modalRef.componentInstance.emitLiquidar.subscribe(() => {
      fn()
      _modalRef.close()
    })

  }

  async openFlujoCajaLiquidacion(planilla: CuentaPagarResponse) {
    const { MdFlujoCajaComponent } = await import('@cuentas-cobrar/planilla-shared/modals/features/md-flujo-caja/md-flujo-caja.component')
    this.flujoCajaService.findFlujoCajaByPlanilla(planilla.libro, planilla.periodo, planilla.mes, planilla.secuencia, -1).subscribe({
      next: (dataFlujo) => {
        const _modalRef = this.modalService.open(MdFlujoCajaComponent, configModal('lg'))
        _modalRef.componentInstance.isFlujoLiquidacion.set(true)
        _modalRef.componentInstance.operaciones.set(dataFlujo)
        _modalRef.componentInstance.emitLiquidar.subscribe(() => {
          _modalRef.close()
        })
      },
      error: () => {
        this.toast.warning('Advertencia', 'No tiene flujo de caja.')
      }
    })
  }

  async openDocumentoReturn(sender: CabeceraPlanilla, data?: any, config?: ConfigRegistroDocumentoDocV) {
    const { MdRegistroDocumentoDocV } = await import('@cuentas-pagar/planilla/planilla-shared/modals/feature/md-registro-documento-doc-v/md-registro-documento-doc-v')
    const { tipmon, femisi } = sender
    const _modal = this.modalService.open(MdRegistroDocumentoDocV, configModal('lg'))
    const configNew = config ?? { showMPago: true, showOperacion: true, showOP: true, showMoneda: false, clientData: true, usecase: ADD_USECASE_VARIOS.DOCUMENTOS_VARIOS } // CONFIGURACION DEFECTO
    _modal.componentInstance.config = configNew
    _modal.componentInstance.triggerMedioPago.set(configNew.showMPago ? true : null)
    _modal.componentInstance.triggerOperacion.set(configNew.showOperacion ? true : null)
    _modal.componentInstance.triggerDocumentos.set(configNew.usecase)
    _modal.componentInstance.monedaPlanilla = tipmon
    _modal.componentInstance.sender.femisi = femisi
    _modal.componentInstance.sender.fvenci = femisi
    if (data) {
      _modal.componentInstance.isEdit = true
      _modal.componentInstance.data = data
      _modal.componentInstance.codban.set(data.codban)
    }
    return handleModalReturn(_modal)
  }

  async openDocumento(sender: CabeceraPlanilla, fn: (result: any) => void, data?: any, config?: ConfigRegistroDocumentoDocV) {
    const _modal = await this.openDocumentoReturn(sender, data, config)
    if (_modal) {
      fn(_modal)
      return
    }
  }

  async openGeneraLetraDinamica(dataSender: CabeceraPlanilla, totales: any, fn: (result: any) => void, key: string = 'cxp') {
    const { MdRegisterLetraDinamicaComponent } = await import('@cuentas-cobrar/planilla-shared/modals/features/md-register-letra-dinamica/md-register-letra-dinamica.component')
    const { femisi, tipmon, tipcam } = dataSender
    const { totdiferencia01, totdiferencia02 } = totales
    const _modalRef = this.modalService.open(MdRegisterLetraDinamicaComponent, configModal('lg'))
    _modalRef.componentInstance.monedaPlanilla = tipmon
    _modalRef.componentInstance.tipcam = tipcam
    _modalRef.componentInstance.fechainicio.set(femisi)
    _modalRef.componentInstance.difMN = totdiferencia01
    _modalRef.componentInstance.difME = totdiferencia02
    _modalRef.componentInstance.key.set(key)
    handleModal(_modalRef, (result: any) => {
      fn(result)
    })
  }

  async openGeneraLetra(dataSender: CabeceraPlanilla, dataPagar: DetalleCuentaPagar, fn: (result: any) => void, data?: any) {
    const { MdRegisterLetraComponent } = await import('@cuentas-cobrar/planilla-shared/modals/features/md-register-letra/md-register-letra.component')
    const { femisi, tipmon } = dataSender

    const _modalRef = this.modalService.open(MdRegisterLetraComponent, configModal('lg'))
    _modalRef.componentInstance.monedaPlanilla = tipmon
    _modalRef.componentInstance.sender.femisi = femisi
    _modalRef.componentInstance.key.set('letras')
    if (dataPagar && !data) {
      const { doc_serie, doc_numero, doc_codcli, doc_razonc } = dataPagar || {}
      _modalRef.componentInstance.sender.refere = `${doc_serie}-${doc_numero}`
      _modalRef.componentInstance.sender.codcli = doc_codcli
      _modalRef.componentInstance.sender.doc_razonc = doc_razonc
      _modalRef.componentInstance.sender.disabledcodcli = !!doc_codcli
      _modalRef.componentInstance.sender.codacep = doc_codcli
      _modalRef.componentInstance.sender.doc_razonc_acep = doc_razonc
      _modalRef.componentInstance.sender.disabledcodacep = !!doc_codcli
    }
    if (data) {
      _modalRef.componentInstance.isEdit = true
      _modalRef.componentInstance.sender = { ..._modalRef.componentInstance.sender, ...data, disabledcodcli: !!data.codcli, disabledcodacep: !!data.codacep }
    }
    handleModal(_modalRef, (result: any) => {
      fn(result)
    })
  }

  async openChequeCobranza(dataSender: CabeceraPlanilla, dataPagar: DetalleCuentaPagar, fn: (result: any) => void, data?: any) {
    const { MdRegisterChequeCobranzaComponent } = await import('@cuentas-cobrar/planilla-shared/modals/features/md-register-cheque-cobranza/md-register-cheque-cobranza.component')
    const { femisi, tipmon } = dataSender
    const _modalRef = this.modalService.open(MdRegisterChequeCobranzaComponent, configModal('lg'))
    _modalRef.componentInstance.monedaPlanilla = tipmon
    _modalRef.componentInstance.sender.femisi = femisi
    _modalRef.componentInstance.key.set('cxp')
    if (dataPagar && !data) {
      const { doc_serie, doc_numero, doc_codcli, doc_razonc } = dataPagar || {}
      _modalRef.componentInstance.sender.refere02 = `${doc_serie}-${doc_numero}`
      _modalRef.componentInstance.sender.codcli = doc_codcli
      _modalRef.componentInstance.sender.doc_razonc = doc_razonc
      _modalRef.componentInstance.sender.disabledcodcli = !!doc_codcli
    }
    if (data) {
      _modalRef.componentInstance.isEdit = true
      _modalRef.componentInstance.sender = { ..._modalRef.componentInstance.sender, ...data, disabledcodcli: !!data.codcli }
    }
    handleModal(_modalRef, (result: any) => {
      fn(result)
    })
  }

  async openNotaContable(dataSender: CabeceraPlanilla, dataPagar: DetalleCuentaPagar, fn: (result: any) => void, data?: any) {
    const { MdNotaContable } = await import('../feature/md-nota-contable/md-nota-contable')
    const { femisi, tipmon, tipcam } = dataSender

    const _modalRef = this.modalService.open(MdNotaContable, configModal('lg'))
    _modalRef.componentInstance.monedaPlanilla = tipmon
    _modalRef.componentInstance.sender.femisi = femisi
    _modalRef.componentInstance.tipcam = +tipcam

    if (dataPagar && !data) {
      const { doc_serie, doc_numero, doc_codcli, doc_razonc } = dataPagar || {}
      _modalRef.componentInstance.sender.refere = `${doc_serie}-${doc_numero}`
      _modalRef.componentInstance.sender.codcli = doc_codcli
      _modalRef.componentInstance.sender.doc_razonc = doc_razonc
      _modalRef.componentInstance.sender.disabledcodcli = !!doc_codcli
      _modalRef.componentInstance.sender.codacep = doc_codcli
      _modalRef.componentInstance.sender.doc_razonc_acep = doc_razonc
      _modalRef.componentInstance.sender.disabledcodacep = !!doc_codcli
    }
    if (data) {
      _modalRef.componentInstance.isEdit = true
      _modalRef.componentInstance.sender = { ..._modalRef.componentInstance.sender, ...data, disabledcodcli: !!data.codcli, disabledcodacep: !!data.codacep }
    }
    handleModal(_modalRef, (result: any) => {
      fn(result)
    })
  }

  async openModalRegisterSaldo(fn: (result: any) => void, data?: any) {
    const { MdRegistroSaldoCxp } = await import('../feature/md-registro-saldo-cxp/md-registro-saldo-cxp')
    const _modalRef = this.modalService.open(MdRegistroSaldoCxp, configModal('md'))
    if (data) {
      _modalRef.componentInstance.isEdit.set(true)
      _modalRef.componentInstance.sender = {
        ...data,
        disabledcuenta: !!data.cuenta,
        disabledcodcli: !!data.codcli
      }
    }
    handleModal(_modalRef, (result: any) => {
      fn(result)
    })
  }
} 