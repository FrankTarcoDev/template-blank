import { inject, Injectable } from '@angular/core';
import { AlertErrorService, configModal, handleErrorsApi, handleModal, ToastService } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { lastValueFrom } from 'rxjs';
import { cleanNumber, formatNumber, validaArray } from 'shared-tsi';
import { DocumentosPendientesService } from '@cuentas-cobrar/consultas/documentos/data-access/documentos-pendientes.service';
import { EstadoCuentaClienteService } from '@cuentas-cobrar/consultas/estado-cuenta/data-access/estado-cuenta-cliente.service';
import { DocumentosPendientesResponse } from '@cuentas-cobrar/consultas/documentos/models/documentos-pendientes-response';
import { DecimalPipe } from '@angular/common';
import { DetalleCuentaCobrar, DetalleDeposito } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';
import { CabeceraPlanilla } from '../models/datasender';
import { FlujoCajaService } from '@configuracion/flujo-caja/data-access/flujo-caja.service';
import { PlanillaCxcResponse } from '../models/planilla-cxc.response';
import { keyCxc, keyDetalle } from '../ui/utils/constantes';
import { TotalesPlanillaCanjes } from '@cuentas-cobrar/planilla/canjes-refinanciaciones/models/planilla-canjes.request';
import { PlanillaBancoTipo } from '@cuentas-cobrar/planilla-bancos/utils/constantes';

@Injectable({
    providedIn: 'root'
})

export class ModalsCxcService {

    private documentosPendientesService = inject(DocumentosPendientesService)
    private estadoCuentaClienteService = inject(EstadoCuentaClienteService)
    private readonly modalService = inject(NgbModal)
    private readonly alertErrorService = inject(AlertErrorService)
    private readonly toast = inject(ToastService)
    private decimalPipe = inject(DecimalPipe)
    private flujoCajaService = inject(FlujoCajaService)

    async openEstadoCuentaCliente(codcli: string = '', descli: string = '', disparador: boolean = false) {

        const {MdEstadoCuentaClienteComponent} = await import('@cuentas-cobrar/consultas/estado-cuenta/features/md-estado-cuenta-cliente/md-estado-cuenta-cliente.component')

        const _modal = this.modalService.open(MdEstadoCuentaClienteComponent, configModal())
        _modal.componentInstance.codcli = codcli
        _modal.componentInstance.descli = descli
        _modal.componentInstance.disabledCli.set(!!codcli)
        _modal.componentInstance.disparador.set(disparador)
    }

    async openDetalleClienteCxc(codcli?: string, solopendientes?: boolean, incdocdes?: boolean, ubicacion?: number, numint?: number) {
        
        const {MdDetalleCuentaPorCobrarComponent} = await import('@cuentas-cobrar/consultas/estado-cuenta/features/md-detalle-cuenta-por-cobrar/md-detalle-cuenta-por-cobrar.component')

        try {
            const result = await lastValueFrom(this.estadoCuentaClienteService.findDetalleCxcByCliente(codcli, solopendientes, incdocdes, ubicacion, numint))
            if (!validaArray(result)) {
                this.toast.error('Error', 'No se encontraron resultados.')
                return;
            }
            const _modal = this.modalService.open(MdDetalleCuentaPorCobrarComponent, configModal())
            _modal.componentInstance.dataList = result
        } catch (err) {
            handleErrorsApi(err, this.alertErrorService)
        }
    }

    async openDocumentosPendientes(row?: any) {

        const {MdDocumentosPendientesComponent} = await import('@cuentas-cobrar/consultas/documentos/features/md-documentos-pendientes/md-documentos-pendientes.component')

        const _modal = this.modalService.open(MdDocumentosPendientesComponent, configModal())
        if (row) {
            _modal.componentInstance.dataRequest.update(data => ({ ...data, codcli: row.codcli, descli: row.razonc }))
            _modal.componentInstance.disabledCliente.set(true)
        }
    }

    async openGestionCobranza(row: DocumentosPendientesResponse, fn : () => void) {

        const {MdGestionCobranzaComponent} = await import('@cuentas-cobrar/consultas/documentos/features/md-gestion-cobranza/md-gestion-cobranza.component')

        const _modal = this.modalService.open(MdGestionCobranzaComponent, configModal('lg'))
        _modal.componentInstance.documento.set(row)
        _modal.result.then(() => { fn() }).catch(() => { })
    }

    async openHistorialSeguimiento(numint: number) {

        const {MdHistorialSeguimientoComponent} = await import('@cuentas-cobrar/consultas/documentos/features/md-historial-seguimiento/md-historial-seguimiento.component')

        this.documentosPendientesService.getDcta100(numint).subscribe({
            next: (res) => {
                if (!validaArray(res)) {
                    this.toast.warning('Advertencia', 'No se encontraron resultados.')
                    return
                }
                const _modal = this.modalService.open(MdHistorialSeguimientoComponent, configModal())
                _modal.componentInstance.dataList.set(res)
            },
            error: () => this.toast.warning('Advertencia', 'No se encontraron resultados.')
        })
    }
    async openCxc<T>(key: string , currentNumint:number[], fn: (result: T) => void) {
        const {MdBuscarCuentasCobrarComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-buscar-cuentas-cobrar/md-buscar-cuentas-cobrar.component')

        const _modalRef = this.modalService.open(MdBuscarCuentasCobrarComponent, configModal('lg'))
        _modalRef.componentInstance.key = key
        _modalRef.componentInstance.currentNumint = currentNumint
        handleModal(_modalRef, (result: T) => fn(result))
    }
    async openOperacion<T>(dataSender: CabeceraPlanilla, fn: (result: T) => void, data?:DetalleDeposito,hasReferenciaSimple?:boolean, viewAlert?:boolean, key: string = 'cxc') {
       const {MdRegisterOperacionComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-register-operacion/md-register-operacion.component')
       const {tipcam} = dataSender

       const _modalRef = this.modalService.open(MdRegisterOperacionComponent, configModal('lg'))
       _modalRef.componentInstance.tcambio = tipcam
       _modalRef.componentInstance.key = key
       _modalRef.componentInstance.periodo = dataSender.periodo
       _modalRef.componentInstance.mes = dataSender.mes
       _modalRef.componentInstance.canViewReferencia.set(hasReferenciaSimple ?? true)
       _modalRef.componentInstance.viewAlert.set(viewAlert ?? false)
       if (data) {
        _modalRef.componentInstance.isEdit = true
        _modalRef.componentInstance.sender.monto = data.deposito
        _modalRef.componentInstance.sender.tipdep = data.tipdep
        _modalRef.componentInstance.sender.codban =  data.codban
        _modalRef.componentInstance.sender.dh = data.dh
        _modalRef.componentInstance.sender.cuenta = data.cuenta
        _modalRef.componentInstance.sender.op = data.op
        _modalRef.componentInstance.sender.item = data.item
        _modalRef.componentInstance.sender.impor01 = formatNumber(this.decimalPipe, cleanNumber(data.impor01 || 0))
        _modalRef.componentInstance.sender.impor02 = formatNumber(this.decimalPipe, cleanNumber(data.impor02 || 0))
        _modalRef.componentInstance.sender.tipmon = data.tipmon || ''
        _modalRef.componentInstance.sender.tcambio = tipcam
        _modalRef.componentInstance.sender.proyec = data.proyec
        _modalRef.componentInstance.sender.codigo = data.codigo
        _modalRef.componentInstance.sender.razon = data.razon
        _modalRef.componentInstance.sender.tdocum = data.tdocum
        _modalRef.componentInstance.sender.serie = data.serie
        _modalRef.componentInstance.sender.numero = data.numero
       }
        
       handleModal(_modalRef, (result: T) => fn(result))
    }

    async openFlujoCaja(detalle: any[], depositos: DetalleDeposito[], planilla: CabeceraPlanilla, fn: () => void) {
        const {MdFlujoCajaComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-flujo-caja/md-flujo-caja.component')
        const _modalRef = this.modalService.open(MdFlujoCajaComponent, configModal('lg'))
        _modalRef.componentInstance.detalle = detalle
        _modalRef.componentInstance.depositos = depositos
        _modalRef.componentInstance.planilla = planilla
        _modalRef.componentInstance.emitLiquidar.subscribe(() => {
            fn()
            _modalRef.close()
        })
        
    }
    async openFlujoCajaLiquidacion(planilla:PlanillaCxcResponse) {
        const {MdFlujoCajaComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-flujo-caja/md-flujo-caja.component')
        this.flujoCajaService.findFlujoCajaByPlanilla(planilla.libro, planilla.periodo, planilla.mes,planilla.secuencia, -1).subscribe({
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

    async openDetallePlanillaCobranza(row: PlanillaCxcResponse) {
        const {MdVerDetalleCxcComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-ver-detalle-cxc/md-ver-detalle-cxc.component')
        const _modalRef = this.modalService.open(MdVerDetalleCxcComponent, configModal())
        _modalRef.componentInstance.cabecera.set(row)
    }

    async openReferenciaSimple<T>(periodo:number, mes:number, fn: (result: T) => void, data?: any) {
        const {MdReferenciaContabilidadComponent} = await import('@contabilidad/modals/features/md-referencia-contabilidad/md-referencia-contabilidad.component')
        const _modalRef = this.modalService.open(MdReferenciaContabilidadComponent, configModal('lg'))
        _modalRef.componentInstance.isSimple.set(true)
        _modalRef.componentInstance.sender.periodo = periodo
        _modalRef.componentInstance.sender.mes = mes
        _modalRef.componentInstance.sender.cuenta = data.cuenta
        _modalRef.componentInstance.sender.codigo = data.codigo
        _modalRef.componentInstance.sender.disabledCodcli = !!data.codigo
        _modalRef.componentInstance.sender.razon = data.razon
        _modalRef.componentInstance.sender.tdocum = data.tdocum
        _modalRef.componentInstance.sender.serie = data.serie
        _modalRef.componentInstance.sender.numero = data.numero
        _modalRef.componentInstance.type.set('cxc')
        handleModal(_modalRef, (result: T) => fn(result))
    }

    async openDocumento(sender: CabeceraPlanilla, fn: (result: any) => void, data?: any) {
        const {MdRegisterDocumentoComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-register-documento/md-register-documento.component')
        const {moneda, fecha} = sender
        const _modal = this.modalService.open(MdRegisterDocumentoComponent, configModal('lg'))
        _modal.componentInstance.monedaPlanilla = moneda
        _modal.componentInstance.sender.femisi = fecha
        _modal.componentInstance.sender.fvenci = fecha
        if(data){
            _modal.componentInstance.isEdit = true
            _modal.componentInstance.sender = {..._modal.componentInstance.sender, ...data , disabledcodcli: !!data.codcli, disabledcoduni: !!data.coduni, disabledcodflu: !!data.codflu}
            _modal.componentInstance.codban.set(data.codban)
        }
        _modal.componentInstance.emitData.subscribe((data:any) => {
            fn(data)
            _modal.close()
        })
    }

    async openFlujoCajaDocVarios(detalle: any[], planilla: CabeceraPlanilla, fn: () => void) {
        const {MdFlujoCajaComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-flujo-caja/md-flujo-caja.component')
        const _modalRef = this.modalService.open(MdFlujoCajaComponent, configModal('lg'))
        _modalRef.componentInstance.detalle = detalle
        _modalRef.componentInstance.planilla = planilla
        _modalRef.componentInstance.keyPlanilla.set(keyCxc.DOCUMENTOS_VARIOS)
        _modalRef.componentInstance.emitLiquidar.subscribe(() => {
            fn()
            _modalRef.close()
        })
    }
    async openGeneraLetra(dataSender: CabeceraPlanilla,dataCobrar: DetalleCuentaCobrar, fn: (result: any) => void, data?: any) {
        const {MdRegisterLetraComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-register-letra/md-register-letra.component')
        const { fecha , moneda } = dataSender
       
        const _modalRef = this.modalService.open(MdRegisterLetraComponent, configModal('lg'))
        _modalRef.componentInstance.monedaPlanilla = moneda
        _modalRef.componentInstance.sender.femisi = fecha
        if(dataCobrar && !data){
            console.log(dataCobrar)
            const { doc_serie, doc_numero, doc_codcli,doc_razonc } = dataCobrar || {}
            _modalRef.componentInstance.sender.refere = `${doc_serie}-${doc_numero}`
            _modalRef.componentInstance.sender.codcli = doc_codcli
            _modalRef.componentInstance.sender.doc_razonc = doc_razonc
            _modalRef.componentInstance.sender.disabledcodcli = !!doc_codcli
            _modalRef.componentInstance.sender.codacep = doc_codcli
            _modalRef.componentInstance.sender.doc_razonc_acep = doc_razonc
            _modalRef.componentInstance.sender.disabledcodacep = !!doc_codcli
        }
        if(data){
            _modalRef.componentInstance.isEdit = true
            _modalRef.componentInstance.sender = {..._modalRef.componentInstance.sender, ...data , disabledcodcli: !!data.codcli, disabledcodacep: !!data.codacep}
        }
        handleModal(_modalRef, (result: any) => {
            fn(result)
        })
    }
    async openGeneraLetraDinamica(dataSender: CabeceraPlanilla,totales: TotalesPlanillaCanjes, fn: (result: any) => void) {
        const {MdRegisterLetraDinamicaComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-register-letra-dinamica/md-register-letra-dinamica.component')
        const { fecha , moneda, tipcam } = dataSender
        const {totdiferencia01 , totdiferencia02} = totales
        const _modalRef = this.modalService.open(MdRegisterLetraDinamicaComponent, configModal('lg'))
        _modalRef.componentInstance.monedaPlanilla = moneda
        _modalRef.componentInstance.tipcam = tipcam
        _modalRef.componentInstance.fechainicio.set(fecha)
        _modalRef.componentInstance.difMN = totdiferencia01
        _modalRef.componentInstance.difME = totdiferencia02
        handleModal(_modalRef, (result: any) => {
            fn(result)
        })
    }

    async openChequeCobranza(dataSender: CabeceraPlanilla,dataCobrar: DetalleCuentaCobrar, fn: (result: any) => void, data?: any) {
        const {MdRegisterChequeCobranzaComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-register-cheque-cobranza/md-register-cheque-cobranza.component')
        const { fecha , moneda } = dataSender
        const _modalRef = this.modalService.open(MdRegisterChequeCobranzaComponent, configModal('lg'))
        _modalRef.componentInstance.monedaPlanilla = moneda
        _modalRef.componentInstance.sender.femisi = fecha
        if(dataCobrar && !data){
            const { doc_serie, doc_numero, doc_codcli,doc_razonc } = dataCobrar || {}
            _modalRef.componentInstance.sender.refere02 = `${doc_serie}-${doc_numero}`
            _modalRef.componentInstance.sender.codcli = doc_codcli
            _modalRef.componentInstance.sender.doc_razonc = doc_razonc
            _modalRef.componentInstance.sender.disabledcodcli = !!doc_codcli
        }
        if(data){
            _modalRef.componentInstance.isEdit = true
            _modalRef.componentInstance.sender = {..._modalRef.componentInstance.sender, ...data , disabledcodcli: !!data.codcli}
        }
        handleModal(_modalRef, (result: any) => {
            fn(result)
        })
    }
    
     async openCargaRapida(keyDocumento: keyCxc | PlanillaBancoTipo, keyDetalle: keyDetalle,detalleNumintList: Set<number>, fn: (result: any) => void, dataCabecera?: CabeceraPlanilla) {
        const {MdCargaRapidaComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-carga-rapida/md-carga-rapida.component')
        const _modalRef = this.modalService.open(MdCargaRapidaComponent, configModal('lg'))
        _modalRef.componentInstance.keyDocumento.set(keyDocumento)
        _modalRef.componentInstance.keyDetalle.set(keyDetalle)
        _modalRef.componentInstance.detalleNumintList.set(detalleNumintList)
        if (dataCabecera) {
            _modalRef.componentInstance.cabeceraPlanilla = dataCabecera
        }
        handleModal(_modalRef, (result: any) => {
            fn(result)
        })
    } 
    async openAsignarFechaRecepcion(row: PlanillaCxcResponse) {
        const {MdAsignarFechaRecepcionComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-asignar-fecha-recepcion/md-asignar-fecha-recepcion.component')
        const _modalRef = this.modalService.open(MdAsignarFechaRecepcionComponent, configModal('lg')) 
        _modalRef.componentInstance.cabeceraPlanilla.set(row)
    }
    async openRenovarLetra(dataLetra: any, isEdit: boolean, fn : (result: any) => void) {
        const {MdRenovarLetraComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-renovar-letra/md-renovar-letra.component')
        const _modalRef = this.modalService.open(MdRenovarLetraComponent, configModal('md')) 
        _modalRef.componentInstance.isEdit.set(isEdit)
        _modalRef.componentInstance.sender = dataLetra
        handleModal(_modalRef, (result: any) => {
            fn(result)
        })
    }
    async openModalImprimirEECC(fn: (result: any) => void) {
        const inputs =  [{ label: 'Letras de Terceros', fieldname: 'letrasTercero',modelo:'check'},
                       { label: 'Garantia',fieldname: 'garantia', modelo:'check'}]
        const { MdRegistroGenericoComponent } = await import('@shared/modals/general/features/md-registro-generico/md-registro-generico.component');
        const _modalRef = this.modalService.open(MdRegistroGenericoComponent, configModal('sm'))
        _modalRef.componentInstance.customType.set('3')
        _modalRef.componentInstance.customTitle.set('Imprimir reporte con')
        _modalRef.componentInstance.inputs = inputs
        _modalRef.componentInstance.sender = { letrasTercero: false, garantia: false }
        handleModal(_modalRef, (result: any) => {
            fn(result)
        })
    }
    async openModalRegisterSaldo(fn: (result: any) => void ,data?:any) {
        const {MdRegisterSaldoComponent} = await import('@cuentas-cobrar/planilla-shared/modals/features/md-register-saldo/md-register-saldo.component')
        const _modalRef = this.modalService.open(MdRegisterSaldoComponent, configModal('md'))
        if (data) {
            _modalRef.componentInstance.isEdit.set(true)
            _modalRef.componentInstance.sender = {
                ...data,
                disabledcuenta: !!data.cuenta,
                disabledcodcli: !!data.codcli
            }
        }
        _modalRef.componentInstance.emitData.subscribe(() => {
            fn(data)
            _modalRef.close()
        })
    }
    async openModalDocumentoPendiente(numint:number) {
       const {MdDocumentoPendienteComponent} = await import('@cuentas-cobrar/consultas/documentos/features/md-documento-pendiente/md-documento-pendiente.component')
       const _modalRef = this.modalService.open(MdDocumentoPendienteComponent, configModal())
       _modalRef.componentInstance.numint.set(numint)
    }


}