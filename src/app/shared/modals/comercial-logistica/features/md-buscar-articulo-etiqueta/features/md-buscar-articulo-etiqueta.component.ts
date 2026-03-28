import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ConsultasModalesComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/consultas-modales-comercial-logistica.service';
import { ArticuloDataSender } from '@shared/modals/comercial-logistica/models/datasender';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { AlmacenSesion, InventarioSesion, SesionService } from 'core-tsi';
import { ButtonComponent, DobleInputComponent, handleEmptyResult, InputComponent, MdGenericoComponent, RadioComponent, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { obtenerInventarioDefault } from 'shared-tsi';
import { datatableArticuloEtiquetas } from '../utils/datatable';
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service';

@Component({
  selector: 'app-md-buscar-articulo-etiqueta',
  imports: [MdGenericoComponent, DobleInputComponent, DobleInputBuscarComponent, ButtonComponent, TableAdvanceComponent, InputComponent, RadioComponent],
  templateUrl: './md-buscar-articulo-etiqueta.component.html',
  styles: ``,
  animations: [fadeInOut]
})
export class MdBuscarArticuloEtiquetaComponent implements OnInit {

  private consultasModalesComercialLogisticaService = inject(ConsultasModalesComercialLogisticaService)

  private readonly modalService = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)
  private readonly sesion = inject(SesionService)
  private readonly articuloService = inject(ArticuloService)


  inventarioList: InventarioSesion[] = []
  almacenesList = signal<AlmacenSesion[]>([])

  title = 'Busqueda de articulos con etiquetas'
  tableHeader = datatableArticuloEtiquetas

  lista = signal<any[]>([])

  tipoStock = [
    { value: 0, label: 'Liquidados', id: 'cero' },
    { value: 1, label: 'En stock', id: 'positivo' },
    { value: 2, label: 'Negativo', id: 'negativo' }
  ]

  sender = {
    tipinv: 1,
    codalm: null,
    codart: '',
    tipStock: 1,
    lote: '',
    ancho: '',//dioptria
    nrocarrete: '',// serie
    preuni: 0
  }

  almacenes = this.sesion.getAlmacenes()

  selectedItems = signal<string[]>([])

  size = computed(() => (this.selectedItems() ?? []).length)
  etiquetas: string[] = []

  ngOnInit(): void {
    this.getRecursos()
  }

  getRecursos() {
    this.articuloService.findRecursosArticulo().subscribe({
      next: (res) => {
        this.inventarioList = res?.inventarios ?? []
        this.sender.tipinv = obtenerInventarioDefault(this.inventarioList)
        this.asignarAlmacen()
      }
    })
  }

  getData() {
    const { tipinv, codalm, codart, lote, ancho, nrocarrete, tipStock } = this.sender
    this.consultasModalesComercialLogisticaService.getArticuloConEtiquetas(tipStock, tipinv, codalm, codart, lote, ancho, nrocarrete).subscribe({
      next: (res) => {
        const filtrar = (res ?? []).filter(item => !this.etiquetas.includes(item.ETIQUETA))
        this.lista.set(filtrar)
      },
      error: () => handleEmptyResult(this.lista, null, this.toast, 'No se pudo obtener datos de artículos con etiquetas.')
    })
  }

  asignarAlmacen() {
    this.almacenesList.set(this.sesion.getAlmacenes().filter(al => al.tipinv == this.sender.tipinv))
    this.sender.codalm = (this.almacenesList() ?? [])[0].codalm
  }

  enviarData() {
    if (this.size() < 1) {
      this.toast.error('', 'Para adicionar debe seleccionar almenos 1 registro')
      return;
    }

    const data = this.createList()
    this.modalService.close(data)
  }

  createList() {
    const checkItems = this.selectedItems().map(item => JSON.parse(item))
    const senderDetalle: ArticuloDataSender[] = checkItems.map((item, index) => {
      const { TIPINV, CODART, DESART, CODALM, CODUNI, STOCK, ANCHO, ETIQUETA, NROCARRETE, LOTE, FINGRESO, SALDO, FVENCI } = item
      const totalCalculado = calcularTotal(1, this.sender.preuni, 0, 0, 0, 0)
      const sender: ArticuloDataSender = {
        positi: index + 1,
        tipinv: TIPINV,
        codart: CODART,
        desart: DESART,
        codalm: CODALM,
        coduni: CODUNI,
        canti: 1,
        preven: this.sender.preuni,
        descu1: 0,
        descu2: 0,
        descu3: 0,
        descu4: 0,
        stock: STOCK,
        consto: 1,
        etiqueta: ETIQUETA,
        disabledEtiqueta: true,
        nrocarrete: NROCARRETE,
        lote: LOTE,
        ancho: ANCHO,
        fvenci: FVENCI,
        fingreso: FINGRESO,
        saldo: SALDO,
        total: totalCalculado
      }
      return sender
    })
    return senderDetalle
  }

}
