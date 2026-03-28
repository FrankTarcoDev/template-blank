import { Component, inject, computed, effect } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DobleInputComponent, MdGenericoComponent, ToastService, InputComponent, AlertaComponent, handleResource, RadioComponent } from 'ng-components-tsi';
import { getFirstItem, validaArray } from 'shared-tsi';
import { ArticuloDetalleService } from '../../data-access/articulo-detalle.service';
import { UnidadMedidaArticulo } from '../../models/articulo-recursos-response.model';
import { ClasesAlternativos } from '../../models/articulo.model';
import { FORM_INFO_MANTENIMIENTO_ARTICULO_CLASES_ALTERNATIVAS_INPUTS } from '../../utils/configuracion';
import { validateClasesAlternativas } from '../../utils/validacion-form';
import { ClaseCodigoGenericoV2 } from '@archivos/shared/models/clase-codigo.model';

@Component({
  selector: 'app-md-register-clases-alternativas',
  imports: [MdGenericoComponent, AlertaComponent, InputComponent, DobleInputComponent, RadioComponent],
  templateUrl: './md-register-clases-alternativas.component.html',
  styleUrl: './md-register-clases-alternativas.component.scss'
})

export class MdRegisterClasesAlternativasComponent {

  private articuloDetalleService = inject(ArticuloDetalleService)

  private readonly activeModal = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  isUpdate: boolean = false

  title = ''
  textAlerta = `El campo 'Decimal' representa la equivalencia entre la Unidad Alternativa configurada y la Unidad por Defecto del artículo. Por ejemplo, si 1 PQT equivale a 16 UND, entonces en el campo 'Decimal' se debe ingresar el valor 16.`

  padding = 'pb-1'
  wlabel = 100

  clasesList: string[] = []
  unidadesList: UnidadMedidaArticulo[] = []
  incluyeOptions = [
    { label: 'Volúmen', id: 'radio_volumen', value: 'V' },
    { label: 'Área', id: 'radio_area', value: 'A' },
  ]

  rxClases = handleResource(() => this.articuloDetalleService.findAllClasesGenericasAlternivas())
  lstClases = computed(() => {
    const data = this.rxClases.value() ?? []
    return this.isUpdate ? data : data.filter((i: any) => !this.clasesList.includes(String(i.clase)))
  })

  sender: ClasesAlternativos = {
    clase: null,
    desclase: null,
    codigo: null,
    descodigo: null,
    vchar: null,
    vstrg: null,
    vreal: null,
    incarea: null,
    incvolumen: null
  }

  showDecimal: boolean = false
  showCadena: boolean = false
  showCaracter: boolean = false
  incluyeSelected: string | null = null

  inputs = FORM_INFO_MANTENIMIENTO_ARTICULO_CLASES_ALTERNATIVAS_INPUTS

  constructor() {
    effect(() => {
      const clases = this.rxClases.value() ?? []
      const lst = this.lstClases() ?? []
      if (!this.isUpdate && clases.length > 0 && lst.length == 0) {
        this.toast.error('Error', 'No hay clases disponibles.')
        this.activeModal.close()
        return
      }
      if (!this.isUpdate && lst.length > 0) {
        this.setClaseInicial(this.lstClases())
      }
    })
    effect(() => {
      if (!this.isUpdate) return
      const clases = this.rxClases.value()
      if (!clases || this.sender.clase == null) return
      const item = clases.find((i: any) => String(i.clase) == String(this.sender.clase))
      if (item) {
        this.applyClaseData(item)
      }
    })
  }

  setClaseInicial(clases: ClaseCodigoGenericoV2[]) {
    if (!validaArray(clases)) {
      this.toast.error('Error', `No se encontraron clases disponibles.`)
      return
    }
    const first = getFirstItem(clases)
    if (!first) {
      this.toast.error('Error', 'No se pudo obtener el primer elemento de la lista.')
      return
    }
    this.applyClaseData(first)
  }

  changeClase() {
    const clases = this.rxClases.value()
    if (!clases) return
    const item = clases.find((i: any) => String(i.clase) == String(this.sender.clase))
    if (!item) return
    this.applyClaseData(item)
  }

  applyClaseData(item: ClaseCodigoGenericoV2) {
    this.sender.clase = item.clase
    this.sender.desclase = item.descri
    this.showDecimal = item.vreal == 'S'
    this.showCadena = item.vstring == 'S'
    this.showCaracter = item.vchar == 'S'
    if (this.sender.incvolumen == 'S') {
      this.incluyeSelected = 'V'
    } else if (this.sender.incarea == 'S') {
      this.incluyeSelected = 'A'
    }
  }

  changeCodigo() {
    const unidad = this.unidadesList.find(i => String(i.coduni) == String(this.sender.codigo))
    if (!unidad) return
    this.sender.descodigo = unidad.desuni
  }

  handleIncluyeChange(value: string) {
    this.sender.incvolumen = value == 'V' ? 'S' : 'N'
    this.sender.incarea = value == 'A' ? 'S' : 'N'
  }

  save() {
    const validate = validateClasesAlternativas(this.sender, this.inputs, this.toast)
    if (!validate) return
    this.activeModal.close({
      accion: this.isUpdate ? 2 : 1,
      sender: this.sender
    })
  }
}
