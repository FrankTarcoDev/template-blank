import { effect, Injectable } from '@angular/core';
import { CabeceraDocumentoComercialComponent } from '../cabecera-documento-comercial.component';

@Injectable({
  providedIn: 'root'
})

export class CabeceraDocumentoComercialEffectsService {

  initEffects(cmp: CabeceraDocumentoComercialComponent) {
    effect(() => {
      const data = cmp.dataDocumento()
      const recursosListos = cmp.recursosListo()
      if (cmp.isInit && data && recursosListos && !cmp.isReutilizar() && !cmp.isPadre()) {
        cmp.nuevoDoc()
        cmp.clean.set(false)
        cmp.cargarDataDesdePadre(data)
        cmp.isInit = false
      }
    })

    effect(() => {
      if (cmp.isReutilizar() && cmp.dataDocumento()) {
        cmp.cargarDataDesdePadre(cmp.dataDocumento())
      }
    })

    effect(() => {
      if (cmp.isPadre() && cmp.dataDocumento()) {
        cmp.cargarDataDesdePadre(cmp.dataDocumento(), false, true)
      }
    })

    effect(() => {
      cmp.asignarClasesDefecto()
    })

    effect(() => {
      if (cmp.clean()) {
        cmp.nuevoDoc(true)
        cmp.clean.set(false)
      }
    })
  }
}
