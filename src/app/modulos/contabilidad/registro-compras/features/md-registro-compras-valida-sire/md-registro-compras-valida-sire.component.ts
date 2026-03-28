import { DatePipe, DecimalPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { RegistroComprasSireService } from '@contabilidad/registro-compras/data-access/registro-compras-sire.service';
import { RegistroComprasResponse } from '@contabilidad/registro-compras/models/registro-compras-response';
import { datatableRegistroComprasValidaSire } from '@contabilidad/registro-compras/utils/datatable-compras-valida-sire';
import { ConsultaContabilidad } from '@contabilidad/shared/models/consulta-contabilidad';
import { renderActivoDinamico, renderSituacContabilidad, situacionesContabilidadClass, situacionesContabilidadMap } from '@shared/utils/general/render-table';
import { PaginadorComponent, MdGenericoComponent, DropdownMenuComponent, handleSuccessResult, handleEmptyResult, ToastService, TableUltimateComponent, TableData, DropdownOption, AlertConfirmationService, handleErrorsApi, AlertErrorService, InputComponent, SelectedRow, ButtonComponent } from "ng-components-tsi";
import { allMesesObj, formatPlanilla, ItemGenerico } from 'shared-tsi';
import { ListRegistroComprasFacade } from '../list-registro-compras/facade/list-registro-compras.facade';
import { SITUACIONES } from '@shared/utils/general/constantes-contabilidad';
import { ValidaSireExcluirRequest } from '@contabilidad/registro-compras/models/valida-sire-excluir.request';
import { ValidaSireDeleteRequest } from '@contabilidad/registro-compras/models/valida-sire-delete.request';
import { fadeInOut } from '@directive/animaciones/fade-animation';

const ESTADOS_VALIDA_SIRE = {
  'ENCONTRADO': 'S',
  'NO_ENCONTRADO': 'N',
  'EXCLUIDO': 'E'
}

@Component({
  selector: 'app-md-registro-compras-valida-sire',
  imports: [PaginadorComponent, MdGenericoComponent, DropdownMenuComponent, TableUltimateComponent, DatePipe, DecimalPipe, NgClass, InputComponent, ButtonComponent, NgTemplateOutlet],
  templateUrl: './md-registro-compras-valida-sire.component.html',
  styleUrl: './md-registro-compras-valida-sire.component.scss',
  providers: [ListRegistroComprasFacade],
  animations:[fadeInOut]
})
export class MdRegistroComprasValidaSireComponent {

  mapMeses = allMesesObj

  private readonly facade = inject(ListRegistroComprasFacade)
  private readonly service = inject(RegistroComprasSireService)
  private readonly toast = inject(ToastService)
  private readonly alertError = inject(AlertErrorService)
  private readonly alertConfirm = inject(AlertConfirmationService)

  planilla = signal<string>(null)

  search: ConsultaContabilidad = { limit: 500, swsire:'' }
  dataList = signal<RegistroComprasResponse[]>([])
  selectedItems = signal<SelectedRow<RegistroComprasResponse>[]>([])
  countSelected = computed(() => this.selectedItems().length)
  
  header = signal<TableData[]>(datatableRegistroComprasValidaSire)
  size = computed(() => this.dataList().length)
  page = signal(1)

  situaciones = situacionesContabilidadMap
  situacionesClass = situacionesContabilidadClass
  render = [renderActivoDinamico(['estado']), renderSituacContabilidad]
  
  estados = ESTADOS_VALIDA_SIRE
  lstEstados: ItemGenerico [] = [
    {codigo: 'S', descri:'✔ Si'},
    {codigo: 'N', descri:'✘ No'},
    {codigo: 'E', descri:'🚫 Excluidos'},
  ]

  hasInconsistencias = (row: RegistroComprasResponse) => {
    const inconsistente = row.femisi != row.femisicom || row.importe != row.importecom
    return row.estado == ESTADOS_VALIDA_SIRE.ENCONTRADO && inconsistente
  }

  hasMenu = (row: RegistroComprasResponse) => row.estado == ESTADOS_VALIDA_SIRE.ENCONTRADO
  rowClassFn = (row: RegistroComprasResponse) => this.hasInconsistencias(row) ? 'text-error' : ''
  
  templateTable = viewChild<TemplateRef<any>>('templateTable')

  //* EFFECTS ----------------------

  private headerEffects = effect(() => {
    const template = this.templateTable()
      if (template) {
        this.header.update(current => current.map(col => ({ ...col, template: ['excluir', 'femisicom', 'importecom', 'situac'].includes(col.fieldname) ? template : null })))
      }
  })

  private initEffects = effect(() => {
    const planillaValue = this.planilla()
      if (planillaValue) {
        this.complete(planillaValue)
        this.searchList()
        return
      }
  })


  opcionesDropdown(data: RegistroComprasResponse): DropdownOption[] {
    return [
      { text: 'Imprimir asiento contabilizado', icon: 'imprimir', action: () => this.impresiones(data) },
      { text: 'Ver detalle de documento', icon: 'trazabilidad', action: () => this.facade.openDetails(data.tipo, data.docume) }
    ]
  }

  impresiones(row: RegistroComprasResponse) {
    const { libro, periodo, mes, asiento, situac } = row
    if (situac != SITUACIONES.CONTABILIZADO) {
      this.toast.error('Error', 'Solo se puede imprimir los registros contabilizados')
      return
    }
    this.facade.impresionesApi(libro, periodo, mes, asiento, null, null, 1)
  }

  complete = (planilla: string) => {
    const { libro, periodo, mes } = formatPlanilla(planilla)
    this.search = { ...this.search, libro, periodo, mes }
  }

  searchList() {
    this.selectedItems.set([])
    const { libro, periodo, mes, limit, offset, swsire } = this.search
    this.service.findAllValidaSire({ libro, periodo, mes, limit, offset, swsire }).subscribe({
      next: (res) => handleSuccessResult(this.dataList, null, res, true),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  loadPaginado = async ({ offset, limit }: { offset: number; limit: number }): Promise<boolean> => {
    this.search.offset = offset
    this.search.limit = limit
    this.searchList()
    return true
  }

  apiResolver(text:string) {
      this.toast.success('Exito', text)
      this.searchList()
  }

  async excluir(row: RegistroComprasResponse) {
    const message = `Se excluira el registro: <b>${row.nserie} - ${row.numero}</b>
    Proveedor: ${row.razon}

    Esta acción debe realizarse únicamente cuando el contador determine que el comprobante no corresponde al Registro de Compras.`
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ texto: message })
    if (!confirm) return
    this.service.excluirSire(this.mapToExcluirSire(row, confirm)).subscribe({
      next:() => this.apiResolver('El registro ha sido excluido correctamente'),
      error:(err) => handleErrorsApi(err, this.alertError)
    })
  }

  mapToExcluirSire(row: RegistroComprasResponse, motivo: string): ValidaSireExcluirRequest {
    const { nserie, numero, dident } = row
    return { 
      libro: this.search.libro, 
      periodo: this.search.periodo, 
      mes: this.search.mes, 
      serie: nserie, 
      numero, 
      dident, 
      motivo }
  }

  async deleteMasivo() {
    const message = `Se eliminaran ${this.countSelected()} registros seleccionados.`
    const confirm = await this.alertConfirm.mostrarModalConfirmacion({ texto: message, showTextarea:false })
    if (!confirm) return
    const requests = this.selectedItems().map(item => this.mapToDeleteSire(item.data))
    this.service.deleteValidaSire(requests).subscribe({
      next:() => {
        this.selectedItems.set([])
        this.apiResolver('Se eliminarón los registros correctamente')
      },
      error:(err) => handleErrorsApi(err, this.alertError)
    })
  }

  mapToDeleteSire(row: RegistroComprasResponse): ValidaSireDeleteRequest {
    const { tdocum, nserie, numero, dident } = row
    return {
      tdocum,
      nserie,
      numero,
      dident,
      periodo: this.search.periodo, 
      mes: this.search.mes, 
    }
  }
}
