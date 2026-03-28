import { Component, computed, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { LibroContableService } from '@contabilidad/configuracion/libros-contables/data-access/libro-contable.service';
import { LibroContable } from '@contabilidad/configuracion/libros-contables/models/libro-contable.model';
import { ConsultaContabilidad } from '@contabilidad/shared/models/consulta-contabilidad';
import { ConfigHeaderContabilidad } from '@contabilidad/shared/ui/header-consulta-contabilidad/header-consulta-contabilidad.component';
import { RecursosService } from '@shared/data-access/recursos.service';
import { AlertaComponent, MdGenericoComponent, InputComponent, handleResource, ButtonComponent, TableUltimateComponent, TableData, handleEmptyResult, ToastService, DropdownMenuComponent, DropdownOption, RadioComponent, InputRadioComponent, AlertConfirmationService, AlertErrorService, handleErrorsApi, SelectedRow } from "ng-components-tsi";
import { allMesesWithApertura, to, validaArray } from 'shared-tsi';
import { DobleInputBuscarComponent } from "@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { RegistroComprasResponse } from '@contabilidad/registro-compras/models/registro-compras-response';
import { renderSituacContabilidad } from '@shared/utils/general/render-table';
import { RegistroComprasService } from '@contabilidad/registro-compras/data-access/registro-compras.service';
import { ListRegistroComprasFacade } from '@contabilidad/registro-compras/features/list-registro-compras/facade/list-registro-compras.facade';
import { SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { FormsModule } from '@angular/forms';
import { CajaChicaManagerService } from '@contabilidad/caja-chica/data-access/caja-chica-manager.service';
import { firstValueFrom } from 'rxjs';
import { CajaChicaVinculaCompraRequest } from '@contabilidad/caja-chica/models/caja-chica-vincula-compra-request';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { mapToVincularRegistroCompras } from '@contabilidad/caja-chica/helper/mapToVincularRegistroCompras';

@Component({
  selector: 'app-md-vincular-registro-compras',
  imports: [AlertaComponent, MdGenericoComponent, InputComponent, ButtonComponent, TableUltimateComponent, DobleInputBuscarComponent, DropdownMenuComponent, FormsModule],
  templateUrl: './md-vincular-registro-compras.component.html',
  styles: `
    .form-check-input{
      width:17px !important;
      height:17px !important;
    }
  `,
  providers: [ListRegistroComprasFacade]
})
export class MdVincularRegistroComprasComponent {

  private service = inject(RegistroComprasService)
  private facade = inject(ListRegistroComprasFacade)
  readonly recursos = inject(RecursosService)
  readonly libroContable = inject(LibroContableService)
  readonly toast = inject(ToastService)
  readonly alertConfirmation = inject(AlertConfirmationService)
  readonly alertError = inject(AlertErrorService)
  readonly manager = inject(CajaChicaManagerService)
  readonly modalService = inject(NgbActiveModal)

  radio = viewChild<TemplateRef<any>>('radio')

  title = 'Vincular documento de registro de compras'
  textAlerta = 'Solo se podrán vincular las compras que estén contabilizadas, que no estén vinculadas a ninguna otra caja, y que no hayan sido canceladas, ni total ni parcialmente.'
  wlabel = 100;
  padding = 'pb-2'

  config: ConfigHeaderContabilidad = { showFechas: false, showSire: true, showProveedor: true, showAsiento: true }

  rxLibros = handleResource(() => this.libroContable.findAll())
  lstLibros = computed(() => this.filterLib(this.rxLibros.value()))
  lstMeses = allMesesWithApertura

  dataList = signal<RegistroComprasResponse[]>([])
  header = signal<TableData[]>(
    [
      { caption: '', fieldname: 'docume' },
      { caption: 'Situac.', fieldname: 'situac', tipo: 'cell-render' },
      { caption: 'Numint', fieldname: 'numint' },
      { caption: 'Serie', fieldname: 'nserie', swmobile: true },
      { caption: 'Numero', fieldname: 'numero', swmobile: true },
      { caption: 'Cod.Proveedor', fieldname: 'codpro' },
      { caption: 'Razón social', fieldname: 'razon' },
      { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'fecha', swmobile: true },
      { caption: 'Importe', fieldname: 'importe', tipo: 'decimal', swmobile: true },
      { caption: 'Concepto', fieldname: 'concep' }
    ]
  )

  condicionesCeldas = [renderSituacContabilidad]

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

  // selected = signal<SelectedRow<RegistroComprasResponse>[]>([])
  // count = computed(() => this.selected().length)
  // haveSelected = computed(() => this.selected().length > 0)

  selectedRow = signal<RegistroComprasResponse | null>(null)

  constructor() {
    effect(() => {
      if (this.radio()) {
        this.header.update(items => items.map((item, i) => i == 0 ? { ...item, template: this.radio() } : item))
      }
    })
  }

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

  buscar() {
    this.service.findAll(this.sender).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  async vincular() {
    if(!this.selectedRow())return
    const confirm =  await this.confirmation()
    if(!confirm) return
    const { tipo, docume} = this.selectedRow()
    const [error, _] = await to(firstValueFrom(this.manager.vinculaCompras(mapToVincularRegistroCompras(tipo,docume, this.tipcaja, this.doccaja))))
    if(error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.modalService.close(true)
  }

  async confirmation() {
    const html = `Seguro que desea vincular el comprobante
    <b>${this.selectedRow()?.tipo}-${this.selectedRow()?.docume}</b>
    a la caja chica <b>${this.tipcaja}-${this.doccaja}</b>?`
    return this.alertConfirmation.mostrarModalConfirmacion({ showTextarea: false, texto: html })
  }

  mapToVincular = (tipo:number, docume:number):CajaChicaVinculaCompraRequest => {
    return { tipcaja: this.tipcaja, doccaja: this.doccaja, tipo, docume  }
  }

}
