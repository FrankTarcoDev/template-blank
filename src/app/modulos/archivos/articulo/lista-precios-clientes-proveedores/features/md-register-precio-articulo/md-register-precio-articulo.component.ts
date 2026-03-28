import { Component, computed, effect, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { CheckBoxComponent, DobleInputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { InputComponent } from '@shared/utils/input/input.component';
import { ListaPrecio } from '../../models/lista-precio.model';
import { validarVacioAndNull } from 'shared-tsi';

@Component({
  selector: 'app-md-register-precio-articulo',
  imports: [MdGenericoComponent, InputComponent, DobleInputComponent, DobleInputBuscarComponent, CheckBoxComponent],
  templateUrl: './md-register-precio-articulo.component.html'
})

export class MdRegisterPrecioArticuloComponent {

  private readonly modalService = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  readonly numericFields: (keyof ListaPrecio)[] = [
    'precio',
    'desc01',
    'desc02',
    'desc03',
    'desc04',
    'desinc',
    'porigv',
    'desmax',
    'desmaxmon',
    'margen',
    'otros',
    'flete',
    'tipinv',
    'codtit'
  ]

  isUpdate = signal<boolean>(false)

  title = computed(() => { return this.isUpdate() ? 'Modificar precio de artículo' : 'Nuevo precio de artículo' })

  padding = 'pb-2'
  wlabel = 120

  monedasList = this.sesion.getSession().monedas

  sender = signal<ListaPrecio>({})
  totalNeto = computed(() => {
    const { precio = 0, desc01 = 0, desc02 = 0, desc03 = 0, desc04 = 0, desinc = 0 } = this.sender()
    const descuentos = [desc01, desc02, desc03, desc04].reduce((acc, d) => acc * ((100 - Number(d)) / 100), 1)
    const total = Number(precio) * descuentos + Number(desinc)
    return total.toFixed(2)
  })
  totalNetoSignal = signal<string>('0.00')

  dontHaveCodart = computed(() => !this.disabledArticulo())

  disabledArticulo = signal<boolean>(false)

  constructor() {
    effect(() => {
      this.totalNetoSignal.set(this.totalNeto())
    })
  }

  updateField(field: keyof ListaPrecio, value: any) { this.sender.update(data => ({ ...data, [field]: value })) }

  onIncIGVChange(value: boolean) {
    const porIGV = value ? 18 : 0
    this.sender.update(data => ({ ...data, porigv: porIGV.toFixed(2) }))
  }

  normalizeNumbers<T>(obj: T, fields: (keyof T)[]): T { return { ...obj, ...Object.fromEntries(fields.map(key => [key, Number(obj[key] ?? 0)])) } }

  closeWithData() {
    if (!validarVacioAndNull(this.sender().codart)) {
      this.toast.warning('Advertencia', 'Debe ingresar un artículo.')
      return
    }
    if (!validarVacioAndNull(this.sender().precio)) {
      this.toast.warning('Advertencia', 'Debe ingresar un precio.')
      return
    }
    this.modalService.close(this.normalizeNumbers(this.sender(), this.numericFields))
  }
}