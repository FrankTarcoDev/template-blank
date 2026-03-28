import { DecimalPipe } from '@angular/common';
import { computed, inject, Injectable, signal } from '@angular/core';
import { SesionService } from 'core-tsi';
import { Motivos, ToastService } from 'ng-components-tsi';
import { FACTORES, formatNumber, getFirstItem, validarVacioAndNull } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})

export class MotivoComercialStoreService {

  private readonly sesion = inject(SesionService)
  private readonly decimalPipe = inject(DecimalPipe)
  private toast = inject(ToastService)
    private lastToastTime: number | null = null

  readonly generaPercepcion = signal(false)
  readonly codmon = signal<'PEN' | 'USD' | string>('PEN')
  readonly incigv = signal(false)
  readonly destin = signal(1)
  readonly permiteAdicionaDetalle = signal(false)
  readonly obligaTransportista = signal(false)
  readonly recargoConsumo = signal(false)
  readonly isAnticipo = signal(false)
  readonly noAfectoIGV = signal(false)
  readonly monigv = signal('0.00')
  readonly almacenDestino = signal(null)
  readonly docayuda = signal(100)
  readonly docayudapv = signal(100)
  readonly clase18DocPadreOrdenPedido = signal<string>('N')
  readonly esDocPadreOrdenPedido = computed(() => this.clase18DocPadreOrdenPedido() === 'S')
  readonly showAlmacenDestino = computed(() => validarVacioAndNull(this.almacenDestino()))
  readonly permiteHerenciaDocOrigen = signal(false);
  readonly  clase52TipoTraslado = signal<string | null>(null);

  loadFromMotivo(extraerMotivo: any) {
    this.generaPercepcion.set(extraerMotivo?.clase53GeneraPercepcion == 'S')
    this.codmon.set(extraerMotivo?.clase01Moneda ?? 'PEN')
    this.incigv.set(extraerMotivo?.clase10incigv == 'S')
    this.destin.set(extraerMotivo?.codmot == 8 ? 2 : 1)
    this.permiteAdicionaDetalle.set(extraerMotivo?.clase61PermiteAdicionarDetalle == 'S')
    this.obligaTransportista.set(extraerMotivo?.clase66ObligaRegistrarTransportista == 'S')
    this.recargoConsumo.set(extraerMotivo?.clase62RecargaConsumo ?? false)
    this.isAnticipo.set(extraerMotivo?.clase25Anticipo === 'S')
    this.noAfectoIGV.set(extraerMotivo?.clase21NoAfectoIGV === 'S')
    this.almacenDestino.set(extraerMotivo?.clase06AlmDestino)
    this.clase18DocPadreOrdenPedido.set(extraerMotivo?.clase18DocPadreOrdenPedido ?? 'N')
    this.clase52TipoTraslado.set(extraerMotivo?.clase52TipoTraslado ?? null);

    const igv = this.noAfectoIGV() ? '0.00' : formatNumber(this.decimalPipe, this.sesion.getFactorByKey(FACTORES.valorDeIGVEnVenta.key))
    this.monigv.set(igv)
    this.docayuda.set(extraerMotivo?.docayuda ?? 100)
    this.docayudapv.set(extraerMotivo?.docayudapv ?? 100)
    this.permiteHerenciaDocOrigen.set(extraerMotivo?.clase64PermiteHerenciaDocOrigen == 'S');
  }

  manejarDataMotivo(
    codmot: number | null | undefined, motivos: Motivos[], dontIncludeMotivos: any[], currentKeyDoc: any, establecerValoresMotivo: (m: Motivos) => void, setBack?: (value: boolean) => void) {

    if (dontIncludeMotivos.includes(currentKeyDoc)) return
    if (this.lastToastTime && Date.now() - this.lastToastTime < 1000) return
    if (!codmot) return

    const extraerMotivo = motivos.find(m => m.codmot == codmot)
    if (!extraerMotivo) {
       const motivoInicial = getFirstItem<Motivos>(motivos)
      if (motivoInicial) {
        establecerValoresMotivo(motivoInicial);
      } else {
        this.lastToastTime = Date.now()
        this.toast.error('Error', `El código de motivo no existe para la emisión del documento. Para poder emitir un documento debe configurar el motivo.`)
        if (setBack) {
          setBack(true)
        }
      }
      return
    }
    establecerValoresMotivo(extraerMotivo)
  }
}
