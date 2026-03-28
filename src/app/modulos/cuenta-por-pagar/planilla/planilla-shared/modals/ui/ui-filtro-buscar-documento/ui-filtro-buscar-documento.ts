import { ChangeDetectionStrategy, Component, computed, inject, input, model } from '@angular/core';
import { TipoDocumentoService } from '@contabilidad/configuracion/tipo-documento/data-access/tipo-documento.service';
import { PlanillaCxpService } from '@cuentas-pagar/planilla/planilla-shared/data-access/planilla-cxp.service';
import { HeaderDataSender } from '@cuentas-pagar/planilla/planilla-shared/models/data-sender';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { SesionService } from 'core-tsi';
import { AutocompleteV2Component, DobleInputComponent, handleResource, InputComponent, ListOptionComponent } from 'ng-components-tsi';
import { configInputsModalPlanillas } from '../../utils/configuracion-modal-planillas';
import { CommonModule, NgTemplateOutlet } from '@angular/common';
import { allMeses } from 'shared-tsi';
import { generarListaPeriodo, labelInterlocutor, tipoInterlocutor } from '../../utils/obtenet-parametros';
import { keyCxp } from '../../utils/constantes';
import { MedioPagoService } from '@configuracion/medio-pago/data-access/medio-pago.service';

@Component({
  selector: 'app-ui-filtro-buscar-documento',
  imports: [DobleInputBuscarComponent, AutocompleteV2Component, DobleInputComponent, InputComponent, ListOptionComponent, NgTemplateOutlet, CommonModule],
  templateUrl: './ui-filtro-buscar-documento.html',
  styleUrl: './ui-filtro-buscar-documento.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiFiltroBuscarDocumento {
  sender = model<HeaderDataSender>({})
  disabledCliente = model<boolean>(false)

  private readonly tipoDocumentoService = inject(TipoDocumentoService)
  private readonly planillaCxpService = inject(PlanillaCxpService)
  private readonly medioPagoService = inject(MedioPagoService)
  private readonly sesion = inject(SesionService)

  wlabel = 140
  padding = 'pb-2'
  key = model<keyCxp>(keyCxp.MODAL_CxP)

  rxDocumentos = handleResource(() => this.tipoDocumentoService.findAll())
  lstDocumentos = computed(() => this.rxDocumentos.value() ?? [])

  rxRecursos = handleResource(() => this.medioPagoService.getMediosPago(true))
  lstMPagos = computed(() => this.rxRecursos.value() ?? [])

  monedaList = this.sesion.getMonedas();

  tituloInterlocutor = computed(() => labelInterlocutor(this.key()))
  typeInterlocutor = computed(() => tipoInterlocutor(this.key()))

  configuraciones = computed(() => configInputsModalPlanillas[this.key() ?? 'cxp'])

  config = input<any>({
    showTodos: true,
    serieClass: 'col-lg-5',
    numeroClass: 'col-lg-4'
  })

  indices = [
    { codigo: 'AMBOS', descri: 'Ambos' },
    { codigo: 'N', descri: 'Nacionales' },
    { codigo: 'E', descri: 'Extranjeros' }
  ]

  mesesList = allMeses
  periodoList = computed(() => generarListaPeriodo(this.sender().periodo))
  isInputProveedor: boolean = true

  cambiar() {
    this.isInputProveedor = !this.isInputProveedor;
    this.disabledCliente.set(false);
    this.sender().codigo = '';
    this.sender().razon = '';
    this.tituloInterlocutor = computed(() => this.isInputProveedor ? labelInterlocutor(this.key()) : 'Personal/Otros');
    this.typeInterlocutor = computed(() => this.isInputProveedor ? tipoInterlocutor(this.key()) : 'subccosto');
  }
}
