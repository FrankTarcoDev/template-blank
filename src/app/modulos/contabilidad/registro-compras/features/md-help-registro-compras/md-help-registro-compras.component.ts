import { Component, computed, inject, signal } from '@angular/core';
import { RegistroComprasService } from '@contabilidad/registro-compras/data-access/registro-compras.service';
import { ListRegistroComprasFacade } from '../list-registro-compras/facade/list-registro-compras.facade';
import { RecursosService } from '@shared/data-access/recursos.service';
import { LibroContableService } from '@contabilidad/configuracion/libros-contables/data-access/libro-contable.service';
import { AlertConfirmationService, AlertErrorService, DropdownOption, handleEmptyResult, handleResource, SelectedRow, TableData, ToastService, TableUltimateComponent, DropdownMenuComponent, ButtonComponent, AlertaComponent, MdGenericoComponent, InputComponent } from 'ng-components-tsi';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ConfigHeaderContabilidad } from '@contabilidad/shared/ui/header-consulta-contabilidad/header-consulta-contabilidad.component';
import { allMesesWithApertura, validaArray } from 'shared-tsi';
import { RegistroComprasResponse, RegistroComprasRetencion } from '@contabilidad/registro-compras/models/registro-compras-response';
import { renderSituacContabilidad } from '@shared/utils/general/render-table';
import { ConsultaContabilidad } from '@contabilidad/shared/models/consulta-contabilidad';
import { SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { LibroContable } from '@contabilidad/configuracion/libros-contables/models/libro-contable.model';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { getDatatableHelpCompras } from '@contabilidad/registro-compras/utils/datatable-help-compras';

export const HELPCOMPRAS = {
  'CAJA_CHICA': 1,
  'RETENCION': 2
} as const

export interface ConfigHelpRegistroCompras {
  usecase?: number;
  tipcaja?: number;
  doccaja?: number;
  periodo?: number;
  mes?:number;
  fecha?:string;
  codpro?:string;
  list?:any[]
}

@Component({
  selector: 'app-md-help-registro-compras',
  imports: [TableUltimateComponent, DropdownMenuComponent, ButtonComponent, AlertaComponent, MdGenericoComponent, InputComponent, DobleInputBuscarComponent],
  templateUrl: './md-help-registro-compras.component.html',
  styles: ``,
  providers: [ListRegistroComprasFacade]
})
export class MdHelpRegistroComprasComponent {

  private service = inject(RegistroComprasService)
  private facade = inject(ListRegistroComprasFacade)
  readonly recursos = inject(RecursosService)
  readonly libroContable = inject(LibroContableService)
  readonly toast = inject(ToastService)
  readonly alertConfirmation = inject(AlertConfirmationService)
  readonly alertError = inject(AlertErrorService)
  readonly modalService = inject(NgbActiveModal)

  usedList:any[] = []
  usecase = signal<number>(HELPCOMPRAS.CAJA_CHICA)
  wlabel = 100;
  padding = 'pb-2'
  title = 'Vincular documento de registro de compras'
  alertaEstandar = 'Solo se podrán vincular las compras que estén contabilizadas, que no estén vinculadas a ninguna otra '
  
  textAlerta = computed(() => {
    if(this.usecase() == HELPCOMPRAS.RETENCION) return `${this.alertaEstandar} retención.`
    return `${this.alertaEstandar}caja, y que no hayan sido canceladas, ni total ni parcialmente.`
  })

  trigger = computed(() => this.usecase() == HELPCOMPRAS.CAJA_CHICA ? true : null )
  triggerRet = computed(() => this.usecase() == HELPCOMPRAS.RETENCION ? true : null )

  config: ConfigHeaderContabilidad = { showFechas: false, showSire: true, showProveedor: true, showAsiento: true }

  rxLibros = handleResource(() => this.libroContable.findAll(), this.trigger)
  lstLibros = computed(() => this.filterLib(this.rxLibros.value()))
  lstMeses = allMesesWithApertura

  rxList = handleResource(() => this.service.findAllRetenciones(this.sender.codcli, this.sender.fhasta), this.triggerRet)
  dataList = signal<RegistroComprasResponse[]>([])
  data = computed(() => this.triggerRet() ? this.resolverRetenciones(this.rxList.value()): this.dataList())
  haveData= computed(() => this.data().length > 0 )

  header = computed(() => getDatatableHelpCompras(this.usecase()))

  condicionesCeldas = [renderSituacContabilidad]
  
  rowClassFn = (row: RegistroComprasRetencion) => {
    if(row.serieret) return 'text-error'
    return ''
  }

  sender: ConsultaContabilidad = {
    periodo: this.recursos.getPeriodoActual(),
    mes: this.recursos.getMesActual(),
    swsire: '',
    swcaja: false,
    swCancelados: 'N',
    libro: '04',
    situac: '1,2'
  }

  tipcaja: number
  doccaja: number

  selected = signal<SelectedRow<RegistroComprasResponse>[]>([])
  count = computed(() => this.selected().length)
  haveSelected = computed(() => this.selected().length > 0)


  opcionesDropdown(row: RegistroComprasResponse): DropdownOption[] {
    return [
      { text: 'Imprimir asiento contabilizado', icon: 'imprimir', condition: row.situac == SITUACIONES.CONTABILIZADO, action: () => this.print(row) },
      { text: 'Ver detalle documento', icon: 'trazabilidad', action: () => this.facade.openDetails(row.tipo, row.docume) },
      { text: 'Documentos adjuntos', icon: 'trazabilidad', action: () => this.facade.openAdjuntos(row.tipo, row.docume) }
    ]
  }

  print(row: RegistroComprasResponse) {
    const { libro, periodo, mes, asiento, tipo, docume } = row
    this.facade.impresionesApi(libro, periodo, mes, asiento, tipo, docume, 1)
  }

  filterLib(list: LibroContable[]) {
    if (!validaArray(list)) return []
    return list.filter(item => item.destino == 3)
  }

  resolverRetenciones(data:RegistroComprasRetencion[]){
    if(!validaArray(data)) return []
    const usados = new Set(this.usedList.map(u => u.numero))
    return data.filter(item => !usados.has(item.numero))
  }

  buscar() {
    this.service.findAll(this.sender).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  async vincular() {
    if(!this.haveSelected())return
    const confirm =  await this.confirmation()
    if(!confirm) return
    const selectedData = this.selected().map(item => item.data)
    this.modalService.close(selectedData)
  }

  async confirmation() {
    const html = `Seguro que desea vincular los
    <b>${this.count()} comprobantes</b>?`
    return this.alertConfirmation.mostrarModalConfirmacion({ showTextarea: false, texto: html })
  }

}
