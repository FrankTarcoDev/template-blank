import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MedioPagoService } from '@configuracion/medio-pago/data-access/medio-pago.service';
import { SesionService } from 'core-tsi';
import { AlertErrorService, InputComponent, DobleInputComponent, MdGenericoComponent, AlertConfirmationService, AlertService, handleResource, showError, ToastService, ButtonComponent, handleErrorsApi } from 'ng-components-tsi';
import { dhList, FACTORES, getValueOfList, cleanNumber, formatNumber } from 'shared-tsi';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { PlanillaCxpService } from '@cuentas-pagar/planilla/planilla-shared/data-access/planilla-cxp.service';
import { PlanillaDocumentoVariosService } from '@cuentas-pagar/planilla/planilla-documentos-varios/data-access/planilla-documentos-varios.service';
import { DocumentosVariosModal } from '../../models/documentos-varios-modal';
import { initValuesModal } from '../../utils/init-values-modal';
import { OverlayModule } from "@angular/cdk/overlay";
import { DecimalPipe, NgClass } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EMPTY, map, Observable } from 'rxjs';
import { TDocumento } from '@contabilidad/configuracion/tipo-documento/models/tdocumento';
import { TipoDocumentoService } from '@contabilidad/configuracion/tipo-documento/data-access/tipo-documento.service';
import { ModalsContabilidadService } from '@contabilidad/modals/data-access/modals-contabilidad.service';
import { ChequeDetail } from '@contabilidad/configuracion/cheque/models/cheque.model';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { ClienteService } from '@archivos/cliente/mantenimiento/data-access/cliente.service';
import { RecursosCuentaCobrarPagarService } from '@shared/modals/cuentas-cobrar-pagar/data-access/recursos-cuenta-cobrar-pagar.service';

export const ADD_USECASE_VARIOS = {
  'DOCUMENTOS_VARIOS': 1,
  'PROVISION': 2,
  'DOCUMENTOS_VARIOS_CARGO': 3,
}

export interface ConfigRegistroDocumentoDocV {
  showMPago?: boolean;
  showOperacion?: boolean;
  showOP?: boolean;
  showMoneda?: boolean;
  clientData?: boolean;
  usecase?: number // 1 CUENTA PAGAR, 2 PROVISION OBLIGACIONES
}

@Component({
  selector: 'app-md-registro-documento-doc-v',
  imports: [InputComponent, DobleInputComponent, DobleInputBuscarComponent, MdGenericoComponent, OverlayModule, NgClass, ButtonComponent],
  templateUrl: './md-registro-documento-doc-v.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [fadeInOut]
})
export class MdRegistroDocumentoDocV {
  private readonly tdocumeService = inject(TipoDocumentoService)
  private readonly planillaCxpService = inject(PlanillaCxpService);
  private readonly planillaDocumentoVariosService = inject(PlanillaDocumentoVariosService);
  private readonly medioPagoService = inject(MedioPagoService)
  private readonly sesion = inject(SesionService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertService = inject(AlertService)
  private readonly toast = inject(ToastService)
  private readonly modalsContabilidadService = inject(ModalsContabilidadService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly decimalPipe = inject(DecimalPipe)
  private readonly modalService = inject(NgbActiveModal)
  private readonly clienteService = inject(ClienteService)
  private readonly recursosCuentaCobrarPagarService = inject(RecursosCuentaCobrarPagarService)

  isEdit: boolean = false;
  isSubccostoSelected = signal<boolean>(false)
  wlabel = 130
  codban = signal<string | null>(null)
  tipcan = signal<number | null>(null)
  refere = signal<string | null>(null)
  monedaPlanilla: string
  data: any

  sender = signal<DocumentosVariosModal>({ ...initValuesModal })

  config: ConfigRegistroDocumentoDocV = { showMPago: true, showOperacion: true }
  triggerMedioPago = signal<boolean>(null)
  triggerOperacion = signal<boolean>(null)
  triggerDocumentos = signal<number>(null)
  rxMediosPago = handleResource(() => this.medioPagoService.getMediosPago(), this.triggerMedioPago)
  mediosPagoList = computed(() => this.rxMediosPago.value() || [])

  mapDocumentos: Record<number, () => Observable<TDocumento[]>> = {
    1: () => this.planillaCxpService.getDocumentosVarios(),
    2: () => this.tdocumeService.findAllForProvisionObligaciones(),
    3: () => this.planillaCxpService.getDocumentosVariosCargo()
  }

  rxDocumentosVarios = rxResource({
    request: this.triggerDocumentos,
    loader: () => {
      const key = this.triggerDocumentos()
      return key ? this.mapDocumentos[key]() : EMPTY
    },
  })

  documentosVariosList = computed(() => this.rxDocumentosVarios.value() || [])

  rxOperaciones = handleResource(() => this.planillaCxpService.getOperacionesDocVarios(), this.triggerOperacion)
  operacionesList = computed(() => this.rxOperaciones.value() || [])

  dhList = dhList
  monedasList = this.sesion.getMonedas()
  hasFlujoCaja = this.sesion.getFactorByKey(FACTORES.tieneFlujoDeCaja.key)

  selectedOperacion = computed(() => {
    const operaciones = this.operacionesList()
    return getValueOfList(operaciones, this.codban(), 'codban')
  })

  permiteAsignarCheque = computed(() => this.tipcan() == 7 && this.codban() != null && this.codban() != '' && !this.sender()?.refere)

  hasFlujoCajaOperacion = computed(() => this.isCuentaFlujoCaja(this.selectedOperacion()?.cuentacta))

  canViewFlujoCaja = computed(() => this.hasFlujoCaja && this.hasFlujoCajaOperacion())

  ngOnInit(): void {
    if (this.isEdit) {
      this.sender.set({ ...this.data, disabledcodcli: !!this.data.codcli, disabledcoduni: !!this.data.coduni, disabledcodflu: !!this.data.codflu })
    }
  }

  private clearFlujoCaja() {
    this.sender.set({ ...this.sender(), codflu: null, desflu: null, disabledcodflu: true, disabledcoduni: true });
  }

  onChangeOperacion() {
    this.codban.set(this.sender().codban)

    if (!this.hasFlujoCajaOperacion()) {
      this.clearFlujoCaja()
    }
  }

  onChangeTipdoc() {
    const documento = getValueOfList(this.documentosVariosList(), this.sender().tipdoc, 'codigo')
    this.sender().dh = documento?.dh ?? null
  }

  private isCuentaFlujoCaja(cuenta?: string): boolean {
    return cuenta?.startsWith('10') ?? false
  }

  onChangeVencimiento() {
    if (this.sender().fvenci < this.sender().femisi) {
      this.alertErrorService.mostrarModalError('La fecha de vencimiento no puede ser menor a la fecha de emisión')
      this.sender().fvenci = null
    }
  }

  processData = (data: any) => {
    if (!this.config.clientData) return
    const clase22 = data.clases.find((c: any) => c.clase == 22);
    this.sender().refere02 = `${data.tiporegret} / ${clase22?.descodigo ?? "NO EXONERADO"}`

    if (data.regret != 3) return;

    this.deduccionRetencionSaldo(data)
  }

  async deduccionRetencionSaldo(data: any) {
    const tasaDisplay = data.tasa % 1 === 0 ? data.tasa.toString() : data.tasa.toFixed(1)
    const importe = cleanNumber(this.sender().importe) || 0

    if (importe < data.tope) return;

    const confirmado = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Desea deducir el ${parseFloat(tasaDisplay)} (%) de retención al saldo?`,
      showTextarea: false
    });

    if (!confirmado) return;

    if (importe != 0) {
      const importeOriginal = importe
      const nuevoImporte = importe * ((100 - data.tasa) / 100)
      this.sender.set({ ...this.sender(), importeOriginal: formatNumber(this.decimalPipe, importeOriginal), importe: formatNumber(this.decimalPipe, nuevoImporte) });
    } else {
      this.alertService.showWarningAlert('Para hacer el cálculo debe ingresar primero el importe')
      this.sender.set({ ...this.sender(), codcli: null, doc_razonc: null, disabledcodcli: false });
    }
  }

  private validations(): boolean {
    if (!this.sender().destipdoc) return showError(this.toast, 'El tipo de documento es invalido')
    if (!this.sender().tipdoc) return showError(this.toast, 'El tipo de documento es obligatorio')
    if (!this.sender().disabledcodcli) {
      const usecase = this.isSubccostoSelected() ? 'Personal/Otros' : 'Proveedor'
      return showError(this.toast, `El ${usecase} es obligatorio`)
    }
    if (!this.sender().importe) return showError(this.toast, 'El importe es obligatorio')
    if (!this.sender().fvenci) return showError(this.toast, 'La fecha de vencimiento es obligatoria')
    if (this.config.showOP && !this.sender().refere) return showError(this.toast, 'La O.P es obligatoria')
    if (this.sender().tipcan == 7 && !this.sender().bancoChequeDetalle) return showError(this.toast, 'Debe asignar un cheque')
    return true
  }

  onChangeMedioPago() {
    this.tipcan.set(+this.sender().tipcan)
  }

  onChangeOP() {
    this.refere.set(this.sender().refere)
  }

  openSeleccionCheque() {
    const banco = Number(this.sender().codban)
    if (!banco) {
      this.toast.error('Error', 'Debe seleccionar un banco para asignar el cheque')
      return
    }
    this.modalsContabilidadService.openDetalleCheque(banco, (data: ChequeDetail) => this.saveCheque(data))
  }

  saveCheque(data: ChequeDetail) {
    this.sender.set({ ...this.sender(), refere: data.correl?.toString(), bancoChequeDetalle: { situac: 'A', serie: data.serie, correl: data.correl, codban: data.codban } })
  }

  async openOrdenCompraPadre() {
    const { disabledcodcli, codcli, doc_razonc, tipmon } = this.sender()
    const result = await this.modalsComercialLogisticaService.openDocumentoPadreMejorado<any>({ docref: TIPO_DOCUMENTO.ORDEN_COMPRA, codmon: tipmon, codcli: codcli, descli: doc_razonc, disabledCliente: disabledcodcli, simple: true, onlyReturn: true, regcomMode: true, isProveedor: false, allDisabledCliente: false, isDocVarios: true })
    if (!result) return
    this.cargarDataDesdePadre(result.first)
  }

  async openOrdenCompraHeredar() {
    const { disabledcodcli, codcli, doc_razonc, tipmon } = this.sender()
    const result = await this.modalsComercialLogisticaService.openDocumentoPadreMejorado<any>({ docref: TIPO_DOCUMENTO.ORDEN_COMPRA, codmon: tipmon, codcli: codcli, descli: doc_razonc, disabledCliente: disabledcodcli, simple: true, onlyReturn: true, regcomMode: false, isProveedor: false, allDisabledCliente: true })
    if (!result) return
    !this.isEdit ? this.cargarDataDesdePadre(result.first) : this.setHeredarData(result.first, {});
  }

  private setHeredarData(doc, aditionalData) {
    this.sender.update(data => ({
      ...data,
      tipmon: doc.tipmon,
      numintref: doc.numint,
      tipdocre: doc.tipdoc,
      numdocre: doc.numdoc,
      seriesre: doc.series,
      femisire: doc.femisi,
      ...aditionalData
    }))
  }

  onContinuar() {
    if (!this.validations()) return
    this.recursosCuentaCobrarPagarService.obtenerCuenta(this.sender().tipdoc, this.sender().codcli, this.monedaPlanilla).subscribe({
      next: (res) => {
        const { status, object, message } = res
        if (status != 1) {
          this.alertErrorService.mostrarModalError(message)
          return;
        }
        const cuenta = object;
        const dataSend: DocumentosVariosModal = {
          ...this.sender(),
          cuenta,
          importe: cleanNumber(this.sender().importe),
          tipcan: this.tipcan(),
        }
        this.modalService.close(dataSend)
      },
      error: () => {
        this.alertErrorService.mostrarModalError('No hay cuenta configurada.')
      }
    })
  }

  private cargarDataDesdePadre(doc) {
    this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.PROVEEDOR, doc.codcli, true).subscribe({
      next: (res) => {
        const aditionalData = {
          concep: `ORDEN DE COMPRA N° ${doc.comprobante}`,
          codcli: doc.codcli,
          doc_razonc: res.razonc,
          disabledcodcli: true,
          importe: formatNumber(this.decimalPipe, doc.preven),
          tipdoc: 'A1'
        }

        this.setHeredarData(doc, aditionalData)

        this.onChangeTipdoc();
        this.processData(res);
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}