import { DecimalPipe } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { SesionService } from 'core-tsi';
import { Motivos, ToastService } from 'ng-components-tsi';
import { FACTORES, formatNumber, getFirstItem, validarVacioAndNull } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})

export class MotivoLogisticaStoreService {

  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly decimalPipe = inject(DecimalPipe)

  private lastToastTime: number | null = null

  readonly sucursales = this.sesion.getSucursales()
  readonly codsuc = this.sesion.getSucursalSelected()
  readonly generaPercepcion = signal(false)
  readonly codmon = signal<'PEN' | 'USD' | string>('PEN')
  readonly incigv = signal(false)
  readonly destin = signal(1)
  readonly hasAlmacenDestino = signal(false)
  readonly almacenDestino = signal(null)
  readonly showAlmacenDestino = computed(() => this.hasAlmacenDestino())
  readonly almacenDefecto = signal(null)
  readonly esDocPadreOrdenPedido = computed(() => this.clase18DocPadreOrdenPedido() === 'S')
  readonly clase18DocPadreOrdenPedido = signal<string>('N')
  readonly monigv = signal('0.00')
  readonly obligaOcFacGuia = signal(null)
  readonly validaObligaOcFacGuia = computed(() => validarVacioAndNull(this.obligaOcFacGuia()))
  readonly docayuda = signal(null)

  loadFromMotivo(extraerMotivo: any, almacenesDestino: any[], almacenesDefecto: any[]) {
    const pickAlmacen = (valor: any, lista: any[]) => lista.find(a => a.codalm == valor)?.codalm ?? lista[0]?.codalm ?? null
    this.codmon.set(extraerMotivo?.clase01Moneda ?? 'PEN')
    this.incigv.set(extraerMotivo?.clase10incigv == 'S')
    this.destin.set(extraerMotivo?.codmot == 8 ? 2 : 1)
    this.hasAlmacenDestino.set(validarVacioAndNull(extraerMotivo?.clase06AlmDestino))
    this.almacenDestino.set(pickAlmacen(extraerMotivo?.clase06AlmDestino, almacenesDestino))
    const sucursal = this.sucursales?.find(s => s.codsuc == this.sesion.getSucursalSelected())
    this.almacenDefecto.set(pickAlmacen(sucursal?.almacenDefecto, almacenesDefecto))
    this.clase18DocPadreOrdenPedido.set(extraerMotivo?.clase18DocPadreOrdenPedido ?? 'N')
    this.monigv.set(formatNumber(this.decimalPipe, this.sesion.getFactorByKey(FACTORES.valorDeIGVEnVenta.key)))
    this.obligaOcFacGuia.set(extraerMotivo?.clase63ObligaRegistrarOcFacGr)
    this.docayuda.set(extraerMotivo?.docayuda ?? null)
  }

  handleMotivo(codmot: number | null | undefined, motivos: Motivos[], establecerValoresMotivo: (m: Motivos) => void, setBack?: (value: boolean) => void) {
    if (this.lastToastTime && Date.now() - this.lastToastTime < 1000) return
    if (!codmot) return
    const extraerMotivo = motivos.find(m => m.codmot == codmot)
    if (!extraerMotivo) {
      const motivoInicial = getFirstItem<Motivos>(motivos)
      if (motivoInicial) {
        establecerValoresMotivo(motivoInicial)
      } else {
        this.lastToastTime = Date.now()
        this.toast.error('Error', `No existen motivos configurados para la emisión del documento.`)
        if (setBack) {
          setBack(true)
        }
      }
      return
    }
    establecerValoresMotivo(extraerMotivo)
  }
}