import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { ButtonComponent, DobleInputComponent, handleEmptyResult, handleResource, MdGenericoComponent, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { ClasesArticuloService } from '@archivos/articulo/clases/data-access/clases-articulo.service';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { dataTableMaestroArticulos } from '../../utils/datatable';
import { ArticuloExoneradoIscManagerService } from '../../data-access/articulo-exonerado-isc-manager.service';

@Component({
  selector: 'app-md-buscar-maestro-articulos',
  imports: [FormsModule, MdGenericoComponent, ButtonComponent, DobleInputComponent, DobleInputBuscarComponent, TableUltimateComponent],
  templateUrl: './md-buscar-maestro-articulos.component.html'
})

export class MdBuscarMaestroArticulosComponent {

  private articuloExoneradoIscManagerService = inject(ArticuloExoneradoIscManagerService)
  private clasesArticuloService = inject(ClasesArticuloService)

  private readonly modalService = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  title = computed(() => {
    const tipinv = this.sender().tipinv;
    const descri = this.sesion.getInventarios()?.find(i => i.tipinv == tipinv)?.dtipinv ?? ''
    return `Artículos del tipo de inventario ${tipinv || ''}${descri ? ' - ' + descri : ''}`;
  })

  wlabel = 150

  rxClases = handleResource(() => this.clasesArticuloService.findAll(this.sender().tipinv))
  lstClases = computed(() => this.rxClases.value() ?? [])

  inventariosList = this.sesion.getInventarios()

  sender = signal({
    tipinv: null,
    clase: null,
    codpro: '',
    soloActivos: true
  })

  tableHeader = dataTableMaestroArticulos

  dataList = signal<any[]>([])
  haveData = computed(() => this.dataList().length > 0)

  selectedItems = signal<any[]>([])
  selectedArticulos = computed(() => {
    return this.selectedItems().map(item => ({
      codart: item.data?.codart,
      desart: item.data?.desart,
      coduni: item.data?.coduni,
      codmon: 'PEN',
      tipisc: '01',
      valor: 0,
      tipinv: this.sender().tipinv
    }))
  })

  haveSelected = computed(() => this.selectedItems().length > 0)

  findAll() {
    const { tipinv, clase, codpro } = this.sender()
    this.articuloExoneradoIscManagerService.findArticuloMaestos(tipinv, clase, codpro).subscribe({
      next: (res) => {
        this.dataList.set(res)
        this.dataList().forEach(row => row._selected = false)
      },
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  closeWithData() { this.modalService.close(this.selectedArticulos()) }
}