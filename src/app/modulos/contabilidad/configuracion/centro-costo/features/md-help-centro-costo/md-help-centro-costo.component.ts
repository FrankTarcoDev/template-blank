import { Component, computed, inject, signal } from '@angular/core';
import { handleResource, MdGenericoComponent, SelectedRow, TableData, TableUltimateComponent } from "ng-components-tsi";
import { CentroCostoService } from '../../data-access/centro-costo.service';
import { CentroCostoResponse } from '../../models/centro-costo-response.model';
import { validaArray } from 'shared-tsi';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

export const datatableHelpCentroCosto:TableData[] = [
  { caption:'Código', fieldname: 'codigo'},
  { caption:'Nombre', fieldname: 'descri'},
]

@Component({
  selector: 'app-md-help-centro-costo',
  imports: [MdGenericoComponent, TableUltimateComponent],
  templateUrl: './md-help-centro-costo.component.html',
  styleUrl: './md-help-centro-costo.component.scss'
})
export class MdHelpCentroCostoComponent {

  private ccostoService = inject(CentroCostoService)
  private modalService = inject(NgbActiveModal)

  tableHeader:TableData[] = datatableHelpCentroCosto

  rxListado = handleResource(() => this.ccostoService.findAll())
  dataList = computed<CentroCostoResponse[]>(() => this.listResolver(this.rxListado.value()))
  haveData = computed(() => this.dataList().length > 0)
  used:string[] = []
  selected = signal<SelectedRow<CentroCostoResponse>[]>([])

  listResolver(data: CentroCostoResponse[]): CentroCostoResponse[] {
    if(!validaArray(data)) return []
    return data.filter(item => !this.used.includes(item.codigo))
  }

  send() {
    const selectedData = this.selected().map(item => item.data)
    this.modalService.close(selectedData)
  }

}
