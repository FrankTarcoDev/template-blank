import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { ButtonComponent, CheckBoxComponent, HeaderComponent, InputComponent, TableAdvanceOptimizadaComponent, ToastService, FormateadorService, ListOptionComponent, handleSuccessResult, handleEmptyResult } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '../../../../../../shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { CpeAnticiposClienteService } from '../../data-access/cpe-anticipos-cliente.service';
import { CpeAnticiposClienteFiltro } from '../../models/cpe-anticipos-cliente-filtro.model';
import { RecursosService } from '../../../../../../shared/data-access/recursos.service';
import { CpeAnticiposClienteResponse } from '../../models/cpe-anticipos-cliente-response.model';
import { datatableFactoresAnticiposClientes } from '../../utils/datatable';
import { dropdownAnimationV2 } from '../../../../../../directivas/animaciones/fade-animation';
import { keyComercial } from '../../../../shared/utils/constantes';
import { titleComercial, titleTableComercial } from '../../../../shared/helpers/obtener-titulo';
import { validationConsultCpeAnticiposCliente } from '../../utils/validaciones';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { ItemGenerico } from 'shared-tsi';

@Component({
  selector: 'app-list-cpe-anticipos-cliente',
  imports: [HeaderComponent, ButtonComponent, InputComponent, DobleInputBuscarComponent, CheckBoxComponent, ListOptionComponent, TableAdvanceOptimizadaComponent],
  templateUrl: './list-cpe-anticipos-cliente.component.html',
  animations: [dropdownAnimationV2]
})

export class ListCpeAnticiposClienteComponent {

  private cpeAnticiposClienteService = inject(CpeAnticiposClienteService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)

  private readonly formateadorService = inject(FormateadorService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  type = input<keyComercial>()

  title = computed(() => titleComercial(this.type()))
  titleTabla = computed(() => titleTableComercial(this.type()))

  wlabel = 50

  indices: ItemGenerico[] = [
    { codigo: '0', descri: 'Todos' },
    { codigo: '1', descri: 'Pendientes' },
    { codigo: '2', descri: 'Cancelados' }
  ]

  sender = signal<CpeAnticiposClienteFiltro>({
    situac: '0',
    fdesde: this.recursos.getFechaActual(),
    fhasta: this.recursos.getFechaActual(),
    ftodos: false,
    codcli: '',
    descli: '',
    detapl: 0
  })

  detaplBoolean = signal<boolean>(this.sender().detapl == 1)

  dataList = signal<CpeAnticiposClienteResponse[]>([])
  tableHeader = datatableFactoresAnticiposClientes

  withFiltro = signal<boolean>(true)
  claseFiltro = computed(() => this.withFiltro() ? 'abierto' : 'cerrado')
  altoContainer = computed(() => this.withFiltro() ? 361 : 226)
  haveData = computed(() => this.dataList().length > 0)

  constructor() {
    effect(() => {
      const isChecked = this.detaplBoolean()
      this.sender.update(data => ({ ...data, detapl: isChecked ? 1 : 0 }))
    })
  }

  validations() {
    return validationConsultCpeAnticiposCliente(this.toast, this.sender())
  }

  findAll() {
    if (!this.validations()) return
    this.cpeAnticiposClienteService.findAnticiposClientes(this.sender()).subscribe({
      next: (res) => handleSuccessResult(this.dataList, this.withFiltro, res, false, this.tableHeader, this.formateadorService),
      error: () => handleEmptyResult(this.dataList, this.withFiltro, this.toast)
    })
  }

  changeFechaFiltro(checked: boolean): void {
    this.sender.update(data => ({ ...data, ftodos: checked }))
    if (checked) {
      this.sender.update(data => ({ ...data, fdesde: '', fhasta: '' }))
    } else {
      const hoy = this.recursos.getFechaActual()
      this.sender.update(data => ({ ...data, fdesde: hoy, fhasta: hoy }))
    }
  }

  detalleDocumento(row: CpeAnticiposClienteResponse) {
    this.modalsComercialLogisticaService.openDetalleDocumento(row.NUMINT)
  }
}