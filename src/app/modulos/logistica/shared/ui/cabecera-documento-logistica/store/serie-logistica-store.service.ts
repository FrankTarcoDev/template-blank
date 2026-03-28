import { inject, Injectable, signal } from '@angular/core';
import { Series, ToastService } from 'ng-components-tsi';
import { getFirstItem, getValueOfList } from 'shared-tsi';

@Injectable({
  providedIn: 'any'
})

export class SerieLogisticaStoreService {

  private readonly toast = inject(ToastService)

  private lastToastTime: number | null = null

  readonly serie = signal<string>(null)
  readonly observ = signal<string>(null)
  readonly disabledNumdoc = signal<boolean>(true)

  loadFromSerie(series: Series[], setBack: (value: boolean) => void) {
    if (this.lastToastTime && Date.now() - this.lastToastTime < 1000) return
    const extraerSerie: Series = getValueOfList(series, true, 'docdef')
    const serieDefault = extraerSerie ?? getFirstItem<Series>(series)
    if (!serieDefault) {
      this.lastToastTime = Date.now()
      this.toast.error('Error', `No existen series configuradas para la emisión del documento.`)
      setBack(true)
      return
    }
    this.serie.set(serieDefault.series)
    this.observ.set(serieDefault.glosa ? serieDefault.glosa.observ : '')
  }

  getObservacionBySerie(series: Series[], serie: string) {
    const extraerSerie: Series = getValueOfList(series, serie, 'series')
    if (!extraerSerie) return
    this.disabledNumdoc.set(extraerSerie.swcorr != 'M')
    if (extraerSerie.glosa) this.observ.set(extraerSerie.glosa?.observ ?? '')
  }
}