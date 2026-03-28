import { Component, computed, inject, signal } from '@angular/core';
import { DataGuiaInternaServiciosDespachoComponent } from 'modulos/logistica/guia-interna-servicios-despacho/features/data-guia-interna-servicios-despacho/data-guia-interna-servicios-despacho.component';
import { keyLogistica, mapTitleTableLogistica } from '../../utils/constantes';
import { GuiaInternaServiciosDespachoResponse } from 'modulos/logistica/guia-interna-servicios-despacho/models/guia-interna-servicios-despacho-response.model';
import { applySwMobile, FORMULARIOS } from 'shared-tsi';
import { SesionService } from 'core-tsi';
import { datatableGuiaInternaServiciosDespacho } from 'modulos/logistica/guia-interna-servicios-despacho/utils/datatable';
import { handleEmptyResult, handleSuccessResult, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { GuiaInternaServiciosDespachoFiltro } from 'modulos/logistica/guia-interna-servicios-despacho/models/guia-interna-servicios-despacho-filtro.model';
import { RecursosService } from '@shared/data-access/recursos.service';
import { GuiaInternaServiciosDespachoService } from 'modulos/logistica/guia-interna-servicios-despacho/data-access/guia-interna-servicios-despacho.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-md-buscar-guia-interna',
  imports: [MdGenericoComponent, DataGuiaInternaServiciosDespachoComponent],
  template: `
    <app-md-generico title="Búsqueda de guía internas" type="5">
      <ng-template #body>
        <app-data-guia-interna-servicios-despacho [dataList]="dataList()" [tableHeader]="tableHeader"
          [(selectedRow)]="selectedRow" [titleTabla]="titleTabla()" [altoContainer]="295" [isModal]="true" (emitModal)="closeWithNumint()" />
      </ng-template>
    </app-md-generico>
  `
})

export class MdBuscarGuiaInternaComponent {

  private guiaInternaServiciosDespachoService = inject(GuiaInternaServiciosDespachoService)

  private readonly sesion = inject(SesionService)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)
  private readonly modalService = inject(NgbActiveModal)

  titleTabla = computed(() => mapTitleTableLogistica[keyLogistica.GUIA_INTERNA])

  sender = signal<GuiaInternaServiciosDespachoFiltro>({
    situac: '',
    fdesde: this.recursos.getFechaActual(),
    fhasta: this.recursos.getFechaActual(),
    codsuc: this.sesion.getSucursalSelected(),
    id: -1,
    codmot: -1,
    codven: -1,
    lugemi: -1,
    codcli: '',
    descli: '',
    limit: 100,
    offset: 0
  })

  dataList = signal<GuiaInternaServiciosDespachoResponse[]>([])
  tableHeader = applySwMobile(this.sesion.getGrilla(FORMULARIOS.consulta_guiaInterna), datatableGuiaInternaServiciosDespacho)

  withFiltro = signal<boolean>(true)
  selectedRow = signal<number>(null)
  page = signal<number>(1)

  isRow = signal<boolean>(false)

  ngOnInit() {
    this.findAll()
  }

  findAll(reload: boolean = false) {
    this.guiaInternaServiciosDespachoService.findAllGuiaInterna(this.sender()).subscribe({
      next: (res) => { handleSuccessResult(this.dataList, this.withFiltro, res, reload, this.tableHeader) },
      error: () => {
        handleEmptyResult(this.dataList, this.withFiltro, this.toast)
        this.modalService.dismiss(null)
      }
    })
  }

  closeWithNumint() {
    if (!this.selectedRow()) {
      this.toast.warning('Advertencia', 'Debe seleccionar una guía interna para continuar.')
      return
    }
    if (this.isRow()) {
      const selectedItem = this.dataList().find(item => item.numint == this.selectedRow())
      this.modalService.close(selectedItem)
    } else {
      this.modalService.close(this.selectedRow())
    }
  }
}