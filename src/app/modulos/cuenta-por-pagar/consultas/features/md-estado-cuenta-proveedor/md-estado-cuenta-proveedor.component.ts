import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { DobleInputBuscarComponent } from "../../../../../shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { DecimalPipe } from '@angular/common';
import { dropdownAnimationV2 } from '../../../../../directivas/animaciones/fade-animation';
import { ButtonComponent, CheckBoxComponent, DobleInputComponent, DropdownOption, InputComponent, InputRadioComponent, MdGenericoComponent, TableAdvanceOptimizadaComponent, FormateadorService, DropdownMenuComponent, handleSuccessResult, handleEmptyResult, ToastService, handleErrorsApi, AlertErrorService, ListOptionComponent } from 'ng-components-tsi';
import { documentosEstadoCuenta } from 'shared-tsi';
import { ClienteCredito } from '@cliente/mantenimiento/models/cliente-cxc.model';
import { ClienteManagerService } from '../../../../archivos/cliente-proveedor-shared/data-access/cliente-manager.service';
import { EstadoCuentaProveedorService } from '../../data-access/estado-cuenta-proveedor.service';
import { datatableProveedorDetalleCxp } from '../../utils/datatable';
import { DocumentosAdjuntosActionService } from '../../../../../shared/data-access/documentos-adjuntos-action.service';
import { ModalsCxpService } from '../../../cuenta-por-pagar-shared/data-access/modals-cxp.service';

@Component({
  selector: 'app-md-estado-cuenta-proveedor',
  imports: [MdGenericoComponent, DecimalPipe, ButtonComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, CheckBoxComponent, DropdownMenuComponent, TableAdvanceOptimizadaComponent, ListOptionComponent],
  templateUrl: './md-estado-cuenta-proveedor.component.html',
  animations: [dropdownAnimationV2]
})

export class MdEstadoCuentaProveedorComponent {

  private clienteManager = inject(ClienteManagerService)
  private modalCxpService = inject(ModalsCxpService)
  private estadoCuentaService = inject(EstadoCuentaProveedorService)

  private readonly adjuntoActionsService = inject(DocumentosAdjuntosActionService)
  private readonly toast = inject(ToastService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly formatService = inject(FormateadorService)

  title = 'Consulta estado de cuenta por proveedor'
  wLabelCol2 = 130
  padding = 'pt-1'

  isModal = input<boolean>(true)

  soloPendientesList = documentosEstadoCuenta

  codcli: string
  descli: string
  disabledCli = signal<boolean>(false)
  solopendientes: boolean = true
  incdocdes: boolean = true
  clienteCredito: ClienteCredito = {} as ClienteCredito


  disparador = signal<boolean>(false)

  dataList = signal<any[]>([])
  haveData = computed(() => this.dataList().length > 0)

  tableHeaderDetalle = datatableProveedorDetalleCxp
  withFiltro = signal(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')

  altoContainer = computed(() => this.handleSize(this.withFiltro(), this.isModal()))

  constructor() {
    effect(() => {
      if (this.disabledCli()) {
        this.getClienteCredito()
      } else {
        this.clienteCredito = {}
        this.dataList.set([])
      }
    })

    effect(() => {
      if (this.disparador()) {
        this.getCxpByCliente()
      }
    })
  }

  opcionesDropdown(row: any): DropdownOption[] {
    return [
      {
        icon: 'trazabilidad',
        text: 'Detalles',
        action: () => this.abrirDetalle(row.tipo, row.docu)
      },
      {
        icon: 'trazabilidad',
        text: 'Documentos Adjuntos',
        action: () => this.documentosAdjuntos(row)
      }
    ]
  }

  handleSize(withFiltro: boolean, isModal: boolean) {
    if (isModal) return withFiltro ? 602 : 300
    return withFiltro ? 497 : 250
  }

  buscarData() {
    this.disparador.set(true)
  }

  getCxpByCliente(reload: boolean = false) {
    this.estadoCuentaService.findCxpByCliente(this.codcli, this.solopendientes, this.incdocdes, 1).subscribe({
      next: (res) => handleSuccessResult(this.dataList, this.withFiltro, res, reload, this.tableHeaderDetalle, this.formatService),
      error: (err) => handleEmptyResult(this.dataList, this.withFiltro, this.toast, err.error)
    })
  }

  getClienteCredito() {
    this.clienteManager.findCreditoByCliente(this.codcli).subscribe({
      next: (res) => this.clienteCredito = res,
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  abrirDetalle(tipo: number, docu: number) {
    this.modalCxpService.openDetalleCxpCliente(this.codcli, this.solopendientes, this.incdocdes, 1, tipo, docu)
  }

  documentosAdjuntos(row: any) {
    const { tipo, docu } = row
    this.adjuntoActionsService.openAdjuntosCompr010(tipo, docu)
  }

}
