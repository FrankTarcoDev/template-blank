import { Component, computed, effect, inject, signal } from '@angular/core';
import { RegistroComprasGuiaService } from '@contabilidad/registro-compras/data-access/registro-compras-guia.service';
import { RegistroComprasManagerService } from '@contabilidad/registro-compras/data-access/registro-compras-manager.service';
import { RegistroComprasGuiaResponse } from '@contabilidad/registro-compras/models/registro-compras-guia-response';
import { datatableVincularHerenciaGuia } from '@contabilidad/registro-compras/utils/datatable-vincular-herencia';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalsComercialLogisticaReportService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica-report.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { ImpresionesComercialLogisticaService } from '@shared/modulos/comercial-logistica/data-access/impresiones-comercial-logistica.service';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { handleResource, MdGenericoComponent, SelectedRow, TableData, TableUltimateComponent, DropdownMenuComponent, DropdownOption, ToastService } from "ng-components-tsi";
import { validaArray } from 'shared-tsi';

@Component({
  selector: 'app-md-vincular-herencia-guia',
  imports: [MdGenericoComponent, TableUltimateComponent, DropdownMenuComponent],
  templateUrl: './md-vincular-herencia-guia.component.html',
  styles: ``
})
export class MdVincularHerenciaGuiaComponent {
  
  title = `Vincular guias internas`

  private service = inject(RegistroComprasGuiaService)
  readonly impresiones = inject(ImpresionesComercialLogisticaService)
  readonly modals = inject(ModalsComercialLogisticaService)
  readonly modalService = inject(NgbActiveModal)
  readonly toast = inject(ToastService)

  codsuc:number
  codcli = signal<string>(null)
  documentoUsecase: TIPO_DOCUMENTO
  rxList = handleResource(() => this.loadResolver(this.codcli()), this.codcli)
  dataList = computed<RegistroComprasGuiaResponse[]>(()=> this.rxList.value() ?? [] )
  haveData = computed(() => this.dataList().length > 0)

  selected = signal<SelectedRow<RegistroComprasGuiaResponse>[]>([])
  haveSelected = computed(() => this.selected().length > 0)
  
  header: TableData[] = datatableVincularHerenciaGuia

  constructor() {
    effect(() => {
      const data = this.rxList.value();
      const load = this.rxList.isLoading()
      if(!validaArray(data) && !load) {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
      }
    })
  }
  
  loadResolver(codcli:string){
    return this.documentoUsecase == TIPO_DOCUMENTO.GUIA_INTERNA_SERVICIOS ? this.service.guiasServiciosNoVinculadas(this.codsuc, codcli) :
    this.service.guiasNoVinculadas(this.codsuc, codcli)
  }

  opcionesDropdown(row: RegistroComprasGuiaResponse): DropdownOption[] {
    return [
      {
        icon: 'imprimir',
        text: 'Imprimir',
        action: () => this.impresiones.printPorTipoDocumentoComercialLogisticaPDF(row.TIPDOC, row.NUMINT)
      },
      {
        icon: 'trazabilidad',
        text: 'Ver detalle documento',
        action: () => this.modals.openDetalleDocumento(row.NUMINT)
      },
    ]
  }

  send() {
    if(!this.haveSelected()){
      this.toast.error('Error', 'Debe seleccionar almenos una guía para vincular.')
      return
    }

    const selected = this.selected().map(item => item.data)
    this.modalService.close(selected)
  }

}
