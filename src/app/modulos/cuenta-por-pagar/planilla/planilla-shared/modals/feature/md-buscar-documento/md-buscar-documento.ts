import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { HeaderDataSender } from '@cuentas-pagar/planilla/planilla-shared/models/data-sender';
import { ButtonComponent, MdGenericoComponent, TableAdvanceComponent, ToastService, CheckBoxComponent, AlertConfirmationService, TableUltimateComponent } from 'ng-components-tsi';
import { UiFiltroBuscarDocumento } from "../../ui/ui-filtro-buscar-documento/ui-filtro-buscar-documento";
import { RecursosCuentaCobrarPagarService } from '@shared/modals/cuentas-cobrar-pagar/data-access/recursos-cuenta-cobrar-pagar.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { MedioPagoService } from '@configuracion/medio-pago/data-access/medio-pago.service';
import { TipoDocumentoService } from '@contabilidad/configuracion/tipo-documento/data-access/tipo-documento.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { RecursosService } from '@shared/data-access/recursos.service';
import { PlanillaCxpService } from '@cuentas-pagar/planilla/planilla-shared/data-access/planilla-cxp.service';
import { keyCxp } from '../../utils/constantes';
import { dataTableModalCxp, labelInterlocutor, tipoInterlocutor, titleModalCxp } from '../../utils/obtenet-parametros';
import { SesionService } from 'core-tsi';
import { obtenerDeducibles, transformarDetalle } from '../../utils/validate-save-cxp';

@Component({
  selector: 'app-md-buscar-documento',
  imports: [MdGenericoComponent, ButtonComponent, UiFiltroBuscarDocumento/*, TableUltimateComponent*/, CheckBoxComponent, TableAdvanceComponent],
  templateUrl: './md-buscar-documento.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MdBuscarDocumento {

  private recursosPlanilla = inject(RecursosCuentaCobrarPagarService)
  private readonly tipoDocumentoService = inject(TipoDocumentoService)
  private recursos = inject(RecursosService)
  private service = inject(PlanillaCxpService)
  private toast = inject(ToastService)
  private activeModal = inject(NgbActiveModal)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly medioPagoService = inject(MedioPagoService)
  private readonly sesion = inject(SesionService);

  key: keyCxp = keyCxp.MODAL_CxP
  sender: HeaderDataSender = {}
  padding = signal<string>('pb-1')
  class = signal<string>('col-lg-9 col-md-12')
  wlabel = signal<number>(100);
  currentNumint: number[] = []

  rxMediosPago = rxResource({
    loader: () => this.medioPagoService.getMediosPago(true)
  })

  rxDocumentoCobranza = rxResource({
    loader: () => this.manejarPeticion()
  })

  medioPagoList = computed(() => this.rxMediosPago.value() ?? [])
  documentosList = computed(() => this.rxDocumentoCobranza.value() ?? [])

  dataList = signal<any[]>([])

  selectedItems = signal<any[]>([])
  selectedRow = signal<any>(null)

  disabledCliente: boolean = false
  agenteRetencion = this.sesion.getFactores().agenteRetencion;
  valorAgente: boolean = false;
  fecha = this.recursos.getFechaActual()

  mapTitle = computed(() => titleModalCxp(this.key))
  mapLabel = computed(() => labelInterlocutor(this.key))
  mapTipo = computed(() => tipoInterlocutor(this.key))
  tableHeader = computed(() => dataTableModalCxp(this.key))

  constructor() {
    effect(() => {
      const lastItem = this.selectedItems()[this.selectedItems().length - 1] || null;
      const data = JSON.parse(lastItem);
      if (data && data.swplanilla === 'S') {
        this.confirmationExistingPayroll(data)
      }
    })
  }

  async confirmationExistingPayroll(data: any) {
    await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `<b>Este documento ya se encuentra en la planilla: ${data.planilla}, se aconseja validar la información.</b>`,
      showTextarea: false,
      mostrarCancelar: false
    })
  }

  rowClass = (row: any) => {
    return {
      'text-error': row.swplanilla === 'S'
    }
  }

  manejarPeticion() {
    if (this.key == keyCxp.MODAL_CxC) {
      return this.recursosPlanilla.getDocumentosCobranza(60, 0)
    }
    return this.tipoDocumentoService.findAll()
  }

  selectRow(result: any) {
    this.selectedRow.set(result)
  }

  descuentaAgentes(checked: boolean) {
    this.valorAgente = checked;

    if (checked) {
      this.selectedItems().forEach(item => {
        this.actualizarSaldo(item, 'saldo', 'saldosret');
        this.actualizarSaldo(item, 'saldome', 'saldosretme');
        this.actualizarSaldo(item, 'saldomn', 'saldosretmn');
      });
    }
  }

  private actualizarSaldo(item: any, saldoKey: string, saldoRetKey: string): void {
    if (item[saldoRetKey] > 0) {
      item[saldoKey] = item[saldoRetKey];
    }
  }

  buscar() {
    if (!this.disabledCliente && [keyCxp.MODAL_CxP, keyCxp.MODAL_CxC].includes(this.key)) {
      this.toast.error('Error', `Es obligatorio seleccionar un ${this.mapTipo()}`)
      return
    }

    const fetch = {
      // 'cxp': this.service.findCxpPendientes(this.sender),
      // 'pago': this.service.findCxpPendientesMpago(this.sender),
      'lote': this.service.findCxpPendientesLote(this.sender),
      // 'cxc': this.service.findCxcPendientes(this.sender),

      // 'aplicacion': this.service.findCxpPendientes(this.sender)
    }

    fetch[this.key].subscribe({
      next: (res) => {
        const resultFilter = res.filter(item => !this.currentNumint.includes(item.numint))
        if (resultFilter.length > 0) {
          this.dataList.set(resultFilter)
          return
        }
        this.dataList.set([])
        this.toast.warning('Advertencia', 'No se encontrarón resultados')

      },
      error: () => {
        this.dataList.set([])
        this.toast.warning('Advertencia', 'No se encontrarón resultados')
      }
    })
  }

  guardar() {
    if ((this.key !== keyCxp.MODAL_LOTE && this.selectedItems().length < 1) || (this.key === keyCxp.MODAL_LOTE && this.selectedRow() === null)) {
      this.toast.error('Error', 'Debe seleccionar almenos un registro')
      return
    }

    const decodificado = this.selectedItems().map(item => ({ ...JSON.parse(item), mediopago: this.sender.tippago, tipcan: this.sender.tippago }));

    switch (this.key) {
      case keyCxp.MODAL_LOTE:
        this.activeModal.close([{ numint: this.selectedRow().numint, tipcan: this.sender.tippago }])
        break;

      case keyCxp.MODAL_CxC:
        this.guardarCxC(decodificado);
        break;

      default:
        this.guardarDetalles(decodificado)
        break;
    }
  }

  private async guardarCxC(details: any[]): Promise<void> {
    if (!this.valorAgente) return;
    const confirm = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `El cliente es Agente de rentención ¿Desea decontar el ${this.selectedItems()[0].tasa}(%) a los documentos afectos?`,
      showTextarea: false
    })

    if (confirm) {
      details.forEach(item => {
        this.actualizarSaldo(item, 'saldo', 'saldosret');
        this.actualizarSaldo(item, 'saldome', 'saldosretme');
        this.actualizarSaldo(item, 'saldomn', 'saldosretmn');
      });
    }
    this.activeModal.close(details)
  }

  private guardarDetalles(details: any[]) {
    const detalles = details.map(objeto => transformarDetalle(objeto, this.sender.tippago));
    const deducibles = obtenerDeducibles(detalles, this.agenteRetencion);

    if (deducibles.length > 0) {
      const tasa = detalles[deducibles[0]].tasa;
      this.confirmationDeduction(tasa, deducibles, detalles);
    } else {
      this.activeModal.close(detalles)
    }
  }

  private async confirmationDeduction(tasa: string, deducibles: number[], detalles: any[]): Promise<void> {
    const confirm = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Desea deducir el ${parseFloat(tasa)}(%) de retención al saldo?`,
      showTextarea: false
    })

    if (confirm) {
      deducibles.forEach(posicion => {
        detalles[posicion].saldo = (detalles[posicion].saldo * (100 - detalles[posicion].tasa)) / 100;
      });
    }
    this.activeModal.close(detalles)
  }
}