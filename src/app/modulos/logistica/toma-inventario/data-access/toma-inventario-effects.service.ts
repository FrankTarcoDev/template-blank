import { effect, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class TomaInventarioEffectsService {

  innitEffects(cmp: any) {
    effect(() => {
      if (cmp.back()) {
        cmp.return()
      }
    })
  }
}