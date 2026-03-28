import { effect, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class ComprobantePercepcionEffectsService {

  innitEffects(cmp: any) {
    effect(() => {
      const size = cmp.detalleSize()
      if (size > 0) {
        cmp.dataSender().obligaClienteDisabled = false
      } else {
        cmp.dataSender().obligaClienteDisabled = true
      }
    })
  }
}