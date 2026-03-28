import { Component, computed, effect, inject, signal } from '@angular/core';
import { ClienteDetalleService } from '@cliente/mantenimiento/data-access/cliente-detalle.service';
import { ToastService, MdGenericoComponent, DobleInputComponent, validarObligatorio, AlertaComponent } from 'ng-components-tsi';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { rxResource } from '@angular/core/rxjs-interop';
import { getFirstItem, validaArray, validaObservable } from 'shared-tsi';
import { ClaseCodigoGenerico } from '../../models/clase-codigo.model';
import { SubcentroCostoDetalleService } from 'modulos/archivos/subcentro-costo/data-access/subcentro-costo-detalle.service';
import { ClaseStrategy } from './factory/Iclase-strategy';
import { ArticuloClaseStrategy } from './factory/Iarticulo-clase.strategy';
import { SubCentroClaseStrategy } from './factory/Isubcentro-clase.strategy';
import { ClienteClaseStrategy } from './factory/Icliente-clase.strategy';
import { ContactoClaseStrategy } from './factory/Icontacto-clase.strategy';
import { DireccionEnvioStrategy } from './factory/Idireccion-envio.strategy';
import { DireccionEnvioService } from '@archivos/cliente/mantenimiento/data-access/direccion-envio.service';
import { ProveedorClaseStrategy } from './factory/Iproveedor-clase.strategy';
import { ContactoDetalleService } from '@archivos/contacto/data-access/contacto-detalle.service';
import { ArticuloDetalleService } from '@archivos/articulo/mantenimiento/data-access/articulo-detalle.service';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { keyMapClases } from '@archivos/shared/utils/constantes';

@Component({
  selector: 'app-md-register-clases',
  imports: [MdGenericoComponent, DobleInputComponent, AlertaComponent],
  templateUrl: './md-register-clases.component.html'
})

export class MdRegisterClasesComponent {

  private articuloDetalleService = inject(ArticuloDetalleService)
  private clienteDetalleService = inject(ClienteDetalleService)
  private subcentroCostoDetalleService = inject(SubcentroCostoDetalleService)
  private contactoDetalle = inject(ContactoDetalleService)
  private direccionEnvioService = inject(DireccionEnvioService)

  private readonly toast = inject(ToastService)

  private readonly activeModal = inject(NgbActiveModal)

  isUpdate: boolean = false

  title = computed(() => `${this.isUpdate ? 'Modificar' : 'Nuevo'} clase`)

  tipinv: number = null
  tipcli: string = null

  clase = signal<string>('')
  clasesList: string[] = []

  type: ARCHIVOS_TYPE = ARCHIVOS_TYPE.CLIENTE
  subtype: ARCHIVOS_TYPE = ARCHIVOS_TYPE.CLIENTE

  showAlerta = computed(() => { return this.strategy()?.showAlerta ? this.strategy().showAlerta(this.clase()) : false })
  textAlerta = computed(() => this.strategy()?.textAlerta ? this.strategy().textAlerta(this.clase()) : '')

  strategy = computed<ClaseStrategy>(() => {
    switch (this.type) {
      case ARCHIVOS_TYPE.ARTICULO:
        return new ArticuloClaseStrategy(this.articuloDetalleService, this.tipinv)
      case ARCHIVOS_TYPE.SUBCENTRO:
        return new SubCentroClaseStrategy(this.subcentroCostoDetalleService, this.tipcli)
      case ARCHIVOS_TYPE.CONTACTOS:
        return new ContactoClaseStrategy(this.contactoDetalle)
      case ARCHIVOS_TYPE.DIRECCION_ENVIO:
        return new DireccionEnvioStrategy(this.direccionEnvioService)
      case ARCHIVOS_TYPE.PROVEEDOR:
        return new ProveedorClaseStrategy(this.clienteDetalleService)
      default:
        return new ClienteClaseStrategy(this.clienteDetalleService)
    }
  })

  rxClases = rxResource({
    request: () => this.strategy,
    loader: () => this.strategy().loadClases()
  })

  rxCodigos = rxResource({
    request: () => [this.clase(), this.strategy()],
    loader: () => {
      if (!this.clase()) return validaObservable(null, null, true)
      return this.strategy().loadCodigos(this.clase())
    }
  })

  map = computed(() => this.strategy()?.keyMap)

  dataClases = computed(() => this.filterClases(this.rxClases.value()))
  dataCodigos = computed(() => this.rxCodigos.value() ?? [])

  sender = {
    clase: null,
    descri: null,
    desclase: null,
    codigo: null,
    descodigo: null
  }


  // keyMapClases = keyMapClases

  constructor() {
    effect(() => {
      const data = this.dataClases()
      if (data.length > 0 && !this.isUpdate) {
        this.processClase(data)
      }
    })

    effect(() => {
      const data = this.dataCodigos()
      if (data.length > 0 && !this.isUpdate) {
        this.processCodigo(data)
      }
    })
  }

  filterClases(data: ClaseCodigoGenerico[]) {
    const list = data ?? []
    if (list.length < 1) return []
    // const keys = keyMapClases[this.type]
    if (this.isUpdate) {
      return list.filter(item =>
        !this.clasesList.includes(String(item[this.map().item])) || String(item[this.map().item]) === String(this.sender.clase)
      )
    }
    return list.filter(item => !this.clasesList.includes(String(item[this.map().item])))
  }

  processClase(clases: ClaseCodigoGenerico[]) {
    if (!validaArray(clases)) {
      this.toast.error('', `No se encontraron clases disponibles`)
      return
    }
    const firstItem = getFirstItem(clases)
    if (!firstItem) {
      this.toast.error('', 'No se pudo obtener el primer elemento de la lista')
      return
    }
    const keys = keyMapClases[this.type]
    this.sender.clase = firstItem[keys.clase]
    this.sender.desclase = firstItem[keys.descri]
    this.clase.set(firstItem[keys.clase]?.toString() ?? '')
  }

  processCodigo(codigos: ClaseCodigoGenerico[]) {
    if (!validaArray(codigos)) {
      this.toast.error('', `No se encontraron códigos en la clase ${this.sender.clase}`)
      return
    }
    const firstItem = getFirstItem(codigos)
    if (!firstItem) {
      this.toast.error('', 'No se pudo obtener el primer elemento de la lista')
      return
    }
    this.sender.codigo = firstItem.codigo
    this.sender.descodigo = firstItem.descri
  }

  changeClase() {
    this.clase.set(this.sender.clase)
  }

  async save() {
    const campos = [
      { key: 'clase', title: 'Clase' },
      { key: 'codigo', title: 'Código' }
    ]

    const valido = validarObligatorio(this.sender, campos, this.toast)
    if (!valido) return
    this.activeModal.close({
      accion: !this.isUpdate ? 1 : 2,
      sender: this.sender
    })
  }

}
