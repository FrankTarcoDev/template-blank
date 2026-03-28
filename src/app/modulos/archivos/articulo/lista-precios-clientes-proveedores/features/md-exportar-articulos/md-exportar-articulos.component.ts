import { Component, computed, effect, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { AlertaComponent, ButtonComponent, DobleInputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { MaestroArticulosListaPrecioFiltro } from '../../models/maestro-articulos-lista-precio-filtro.model';
import { DescargasArchivosService } from '@archivos/shared/data-access/descargas-archivos.service';
import { NgClass } from '@angular/common';
import { validarVacioAndNull } from 'shared-tsi';

type ClaseKeys = 'clase' | 'clase2' | 'clase3' | 'clase4' | 'clase5' | 'clase6'

@Component({
  selector: 'app-md-exportar-articulos',
  imports: [NgClass, MdGenericoComponent, AlertaComponent, ButtonComponent, DobleInputComponent, DobleInputBuscarComponent],
  templateUrl: './md-exportar-articulos.component.html'
})

export class MdExportarArticulosComponent {

  private readonly descargasArchivosService = inject(DescargasArchivosService)
  private readonly modalService = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  title = computed(() => {
    const tipinv = this.sender().tipinv;
    const descri = this.sesion.getInventarios()?.find(i => i.tipinv == tipinv)?.dtipinv ?? ''
    return `Artículos del tipo de inventario ${tipinv || ''}${descri ? ' - ' + descri : ''}`;
  })

  padding = 'pb-2'
  wlabel = 200

  inventariosList = signal<any[]>([])
  titulosList = signal<any[]>([])
  lstTReference = signal<any[]>([])
  filteredTReference = computed(() => this.lstTReference().filter(ref => ref.desclase && ref.desclase.trim() != ''))
  haveTReference = computed(() => this.filteredTReference().length > 0)

  sender = signal<MaestroArticulosListaPrecioFiltro>({ soloActivos: true })

  obligaClase = signal<boolean>(false)
  isPrecioClientes = signal<boolean>(false)

  senderReference = signal<Record<number, string>>({})

  allDisabled = true

  constructor() {
    effect(() => {
      this.sender.update(data => ({ ...data, vencom: this.isPrecioClientes() ? 1 : 2 }))
    })
    effect(() => {
      const refs = this.filteredTReference()
      const referenceValues = this.senderReference()
      this.sender.update(data => {
        const updated: MaestroArticulosListaPrecioFiltro = { ...data }
        const claseKeys: ClaseKeys[] = ['clase', 'clase2', 'clase3', 'clase4', 'clase5', 'clase6']
        claseKeys.forEach(key => { updated[key] = '' })
        refs.forEach((ref, index) => {
          const key = claseKeys[index]
          if (!key) return
          updated[key] = referenceValues[ref.clase]
        })
        return updated
      })
    })
  }

  updateClase(clase: number, value: string) { this.senderReference.update(data => ({ ...data, [clase]: value })) }

  buildAuxiliarData(ref: any) {
    return {
      tipinv: ref.tipinv,
      clase: ref.clase,
      descodigo: this.senderReference()[ref.clase] ?? ''
    }
  }

  downloadExcel() {
    if (this.obligaClase()) {
      if (this.haveTReference()) {
        const hasClase = Object.values(this.senderReference()).some(value => !!value && value.trim() != '')
        if (!hasClase) {
          this.toast.warning('Advertencia', 'Debe ingresar al menos una clase.')
          return
        }
      }
    }
    if (!this.allDisabled) {
      if (!validarVacioAndNull(this.sender().codpro)) {
        this.toast.warning('Advertencia', 'Debe ingresar un código de proveedor.')
        return
      }
      if (!validarVacioAndNull(this.sender().despro)) {
        this.toast.warning('Advertencia', 'Debe ingresar una descripción de proveedor.')
        return
      }
    }
    this.descargasArchivosService.downloadMaestroArticulosListaPreciosExcel(this.sender(), `Lista de precios ${this.isPrecioClientes() ? 'clientes' : 'proveedores'}.xlsx`)
  }

  closeWithData() { this.modalService.close() }
}