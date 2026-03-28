import { Component, computed, effect, inject, linkedSignal, signal, TemplateRef, viewChild } from '@angular/core';
import { MdGenericoComponent, ButtonComponent, handleEmptyResult, ToastService, TableAdvanceComponent, InputComponent, TableUltimateComponent, SelectedRow } from "ng-components-tsi";
import { UiFiltroAddItemContabilidadComponent } from "@contabilidad/modals/ui/ui-filtro-add-item-contabilidad/ui-filtro-add-item-contabilidad.component";
import { SaldoCuentaService } from '@contabilidad/modals/data-access/saldo-cuenta.service';
import { SaldoCuentaResponse } from '@contabilidad/modals/models/saldo-cuenta.response';
import { DetalleMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { datatableModalSaldoCuentas, datatableModalSaldoCuentasSimple } from '@contabilidad/modals/utils/datatable';
import { formatNumber, validaArray } from 'shared-tsi';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DecimalPipe } from '@angular/common';
import { fadeInOut } from '@directive/animaciones/fade-animation';

@Component({
  selector: 'app-md-referencia-contabilidad',
  imports: [MdGenericoComponent, UiFiltroAddItemContabilidadComponent, ButtonComponent, TableAdvanceComponent, InputComponent, TableUltimateComponent],
  templateUrl: './md-referencia-contabilidad.component.html',
  styles: ``,
  animations:[fadeInOut]
})
export class MdReferenciaContabilidadComponent {

  private readonly saldoCuentaService = inject(SaldoCuentaService)
  private readonly toast = inject(ToastService)
  private readonly modalService = inject(NgbActiveModal)
  private readonly decimalPipe = inject(DecimalPipe)

  inputCelda = viewChild<TemplateRef<any>>('inputCelda')
  type = signal<'contabilidad' | 'cxc'>('contabilidad')
  title = 'Documento de referencia'
  dataList = signal<SaldoCuentaResponse[]>([])
  haveData = computed(() => this.dataList().length > 0 )
  usedDetalle: DetalleMantenerAsiento[] = []
  isSimple = signal(true)
  tableHeader = linkedSignal(() => this.isSimple() ? datatableModalSaldoCuentasSimple : datatableModalSaldoCuentas)
  config = computed(() => ({showTodos:true,showFecha:this.isSimple(),serieClass:'col-lg-4',numeroClass:'col-lg-3'}))
  sender:DetalleMantenerAsiento = {}
  senderAux:DetalleMantenerAsiento = {}
  selectedItems = signal<SelectedRow<SaldoCuentaResponse>[]>([])
  haveSelected = computed(() => validaArray(this.selectedItems()))
  checkTodos = signal(true)

  enabledSave = computed(() => {
    if(!this.isSimple() && !this.haveSelected()) return true
    return false
  })

  enabledInput = (id:string) => computed(() => {
    const selected = new Set(this.selectedItems().map(i => i.data.ID ))
    return selected.has(id)
  })

  constructor() {
    effect(() => {
      if(this.inputCelda()){
        this.tableHeader.update(current => current.map( h => ({...h, template: this.isSimple() ? null : ( ['SALDO01', 'SALDO02'].includes(h.fieldname) ? this.inputCelda() : null ) })) )
      }
    })
  }

  onBuscar() {
    const usedIds = new Set(this.usedDetalle.map(u => u.id))
    this.saldoCuentaService.findAll(this.sender).subscribe({
      next:(res) => this.dataList.set(res.filter(item => !usedIds.has(item.ID))),
      error:() => handleEmptyResult(this.dataList,null, this.toast)
    })
  }

  onRadio(data: SaldoCuentaResponse) {
    this.sender.disabledTdocum = false
    this.sender = this.handleMapItem(data, this.sender)
  }

  handleMapItem(data: SaldoCuentaResponse, current: DetalleMantenerAsiento) {
    const importe01 = formatNumber(this.decimalPipe, data.SALDO01)
    const importe02 = formatNumber(this.decimalPipe, data.SALDO02)
    return {...current, 
      codigo: data.CODIGO,
      razon: data.RAZON,
      disabledCodcli: true,
      tdocum: data.TDOCUM,
      serie: data.SERIE,
      numero: data.NUMERO,
      dh: data.DH == 'D' ? 'H' : 'D',
      fdocum: data.FECHA,
      moneda: data.MONEDA,
      importe: data.MONEDA == 'PEN' ? importe01 : importe02,
      impor01: importe01,
      impor02: importe02,
      id: data.ID
    }
  }

  onSave() {
    if(!this.isSimple() && !this.haveSelected()) {
      this.toast.error('Error', 'Elija al menos un documento de la lista')
      return
    }
    const result = {
      type: this.isSimple() ? 1 : 2,
      data: this.handleSave(this.isSimple())
    }
    this.modalService.close(result)
  }

  handleSave(simple:boolean){
    if(simple) return this.sender
    return this.selectedItems().map(i => {
      const item = i.data
      return this.handleMapItem(item, this.senderAux)
    })
  }

  // enabledRegistro(it:SaldoCuentaResponse) {
  //   const createID = createIDSaldo(it.CUENTA, it.CODIGO, it.TDOCUM, it.SERIE, it.NUMERO)
  //   const ids = new Set(this.selectedItems().map(i => (JSON.parse(i) as SaldoCuentaResponse).ID));
  //   return ids.has(createID)
  // }

  // createID(it:SaldoCuentaResponse) {
  //   return createIDSaldo(it.CUENTA, it.CODIGO, it.TDOCUM, it.SERIE, it.NUMERO)
  // }
}
