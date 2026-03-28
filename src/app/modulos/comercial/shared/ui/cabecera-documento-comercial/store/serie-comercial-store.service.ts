import { Injectable, signal } from '@angular/core';
import { Series } from 'ng-components-tsi';
import { getFirstItem, getValueOfList } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})

export class SerieComercialStoreService {

  readonly serie = signal<string>(null)
  readonly observ = signal<string>(null)
  readonly disabledNumdoc = signal<boolean>(true)

  loadFromSerie(series: Series[]) {
    const extraerSerie: Series = getValueOfList(series, true, 'docdef')
    const serieDefault = extraerSerie ?? getFirstItem<Series>(series)
    if (!serieDefault) return;
    this.serie.set(serieDefault.series)
    this.observ.set(serieDefault.glosa ? serieDefault.glosa.observ : '')
  }

  changeGlosaBySerie(series: Series[], serie: string) {
    const extraerSerie: Series = getValueOfList(series, serie, 'series')
    if (!extraerSerie) return
    this.disabledNumdoc.set(extraerSerie.swcorr !== 'M')
    if (extraerSerie.glosa) {
      this.observ.set(extraerSerie.glosa?.observ ?? '')
    }
  }
}
