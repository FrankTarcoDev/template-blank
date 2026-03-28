import { Component, computed, inject, input, model, signal } from '@angular/core';
import { CheckBoxComponent, DobleInputComponent, InputComponent, ButtonComponent, ToastService, handleResourceV2 } from 'ng-components-tsi';
import { ItemGenerico } from 'shared-tsi';
import { ArticuloDetalleService } from '../../data-access/articulo-detalle.service';
import { DETALLE_ARTICULO } from '../../utils/constantes';
import { GlosaArticulo } from '../../models/articulo.model';
import { FORM_INFO_MANTENIMIENTO_ARTICULO } from '../../utils/configuracion';

@Component({
  selector: 'app-tab-articulo-detraccion-glosa',
  imports: [ButtonComponent, InputComponent, DobleInputComponent, CheckBoxComponent],
  templateUrl: './tab-articulo-detraccion-glosa.component.html'
})

export class TabArticuloDetraccionGlosaComponent {

  private articuloDetalleService = inject(ArticuloDetalleService)

  private readonly toast = inject(ToastService)

  isConsult = input<boolean>(false)

  key = input<DETALLE_ARTICULO>(DETALLE_ARTICULO.GLOSA)
  mapKey = DETALLE_ARTICULO

  tipinv = input<number>(null)
  codart = input<string>('')

  padding = 'pb-2'
  wlabel = 160

  data1List = input<any[]>([])
  data2List = input<any[]>([])
  data3List = input<any[]>([])

  glosaList: ItemGenerico[] = [
    { codigo: 1, descri: 'Glosa para cotizaciones' },
    { codigo: 2, descri: 'Glosa para facturación' },
    { codigo: 3, descri: 'Glosa para presupuestos' },
    { codigo: 4, descri: 'Glosa para orden de pedido' }
  ]

  sender = model<any>({
    tasdet: null,
    tipope: null,
    tipbys: null
  })
  
  senderGlosa: GlosaArticulo = {
    tipo: 1,
    tipinv: this.tipinv(),
    codart: this.codart(),
    observ: '',
    swdefaul: 'N',
    swdefaulBool: false
  }
  tipo = signal<number>(1)

  inputs = FORM_INFO_MANTENIMIENTO_ARTICULO

  rxGlosa = handleResourceV2(() => {
    if (!this.tipinv() || !this.codart()) return
    return this.obtenerGlosa(this.tipinv(), this.codart(), this.tipo())
  }, this.tipo)
  lstGlosa = computed(() => this.rxGlosa.value())

  obtenerGlosa(tipinv: number, codart: string, tipo: number) {
    this.articuloDetalleService.findGlosa(tipinv, codart, tipo).subscribe({
      next: (res: any) => {
        this.senderGlosa = { ...res, swdefaulBool: res.swdefaul == 'S' }
      },
      error: () => {
        this.senderGlosa = {
          tipo: tipo,
          tipinv: this.tipinv(),
          codart: this.codart(),
          observ: '',
          swdefaul: 'N',
          swdefaulBool: false
        }
      }
    })
  }

  saveGlosa() {
    this.senderGlosa = { ...this.senderGlosa, swdefaul: this.senderGlosa.swdefaulBool ? 'S' : 'N' }
    this.articuloDetalleService.updateGlosa(this.senderGlosa).subscribe({
      next: () => { this.toast.success('Éxito', `Se modificó la glosa correctamente.`) }
    })
  }
}