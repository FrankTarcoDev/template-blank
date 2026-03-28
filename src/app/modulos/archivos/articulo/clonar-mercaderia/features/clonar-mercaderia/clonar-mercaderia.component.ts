
import { Component, computed, effect, inject, signal } from '@angular/core';
import { ButtonComponent, DobleInputComponent, ToastService, TableAdvanceOptimizadaComponent, handleResource, HeaderComponent, AlertConfirmationService, handleErrorsApi, AlertErrorService } from 'ng-components-tsi';
import { getFirstItem, validaArray } from 'shared-tsi';
import { InventarioSesion } from 'core-tsi';
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service';
import { ArticuloRecursosResponse } from '@archivos/articulo/mantenimiento/models/articulo-recursos-response.model';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { ArticuloConsultResponse, Clase } from '@archivos/articulo/mantenimiento/models/articulo-consult-response.model';
import { dataTableClonarMercaderia } from '../../utils/datatable';

@Component({
  selector: 'app-clonar-mercaderia',
  imports: [ButtonComponent, HeaderComponent, DobleInputComponent, DobleInputBuscarComponent, TableAdvanceOptimizadaComponent],
  templateUrl: './clonar-mercaderia.component.html'
})

export default class ClonarMercaderiaComponent {

  private articuloService = inject(ArticuloService)

  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  title = 'Clonar mercadería'
  titleTabla = 'Artículo'

  padding = 'pb-2'
  wlabel = 160

  rxInventarios = handleResource(() => this.articuloService.findRecursosArticulo())
  lstInventario = computed(() => this.handleDataRecursos(this.rxInventarios.value()))
  haveInventarios = computed(() => this.lstInventario().length > 0)

  sender = signal({
    tipinv: null,
    tipinvdes: 8,
    codart: '',
    desart: '',
    simpleSearch: true
  })

  dataList = signal<Clase[]>([])
  haveData = computed(() => this.dataList().length > 0)
  tableHeader = dataTableClonarMercaderia

  altoContainer = 283

  disabledArticulo = signal<boolean>(false)

  constructor() {
    effect(() => {
      if (this.haveInventarios()) {
        this.getInventoryDefault(this.lstInventario())
      }
    })
    effect(() => {
      if (!this.disabledArticulo()) {
        this.dataList.set([])
      }
    })
  }

  handleDataRecursos(data: ArticuloRecursosResponse) {
    if (!!!data) return []
    if (!validaArray(data.inventarios)) return []
    return data.inventarios
  }

  getInventoryDefault(list: InventarioSesion[]) {
    if (!validaArray(list)) return

    const destino = list.find(item => item.tipinv == 8)
    if (destino) {
      this.sender.update(current => ({ ...current, tipinvdes: destino.tipinv }))
    } else {
      const firstItem = getFirstItem(list)
      if (!firstItem) return
      this.sender.update(current => ({ ...current, tipinvdes: firstItem.tipinv }))
    }

    const defaults = list.filter(item => item.swdefaul == 'S')
    if (defaults.length > 0) {
      this.handleFirstItem(defaults)
      return
    }
    this.handleFirstItem(list)
  }

  handleFirstItem(data: InventarioSesion[]) {
    const firstItem = getFirstItem(data)
    if (!firstItem) return
    this.sender.update(current => ({ ...current, tipinv: firstItem.tipinv }))
  }

  processData(res: ArticuloConsultResponse) { this.dataList.set(res.clases ?? []) }

  async clonar() {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `Se clonará la información del artículo
              ¿Está seguro de clonar el artículo 
              <b>${this.sender().codart} - ${this.sender().desart}</b> ?`,
      showTextarea: false
    })
    if (!motivo) return

    const sender = {
      tipinvori: this.sender().tipinv,
      tipinvdes: this.sender().tipinvdes,
      codart: this.sender().codart
    }
    this.articuloService.clone(sender).subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se clonó correctamente.')
        this.cleanArticulo()
      },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }

  cleanArticulo() {
    this.dataList.set([])
    this.sender.update(current => ({ ...current, codart: '', desart: '' }))
    this.disabledArticulo.set(false)
  }
}