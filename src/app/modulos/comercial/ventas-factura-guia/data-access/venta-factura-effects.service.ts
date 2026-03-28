import { effect, inject, Injectable } from '@angular/core';
import { MotivoComercialStoreService } from '@comercial/shared/ui/cabecera-documento-comercial/store/motivo-comercial-store.service';
import { cleanDataCalcular } from '@shared/modulos/comercial-logistica/helper/genera-data-calcular';
import { mockItems } from '@shared/modulos/comercial-logistica/utils/mock-data';
import { SesionService } from 'core-tsi';
import { obtenerInventarioDefault } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})
export class VentaFacturaEffectsService {

   private sesion = inject(SesionService)
   private readonly motivoStoreService = inject(MotivoComercialStoreService)

  innitEffects(cmp: any) {
    effect(() => {
      const size = cmp.detalleSize()
      if (size > 0) {
        cmp.disabledMoneda.set(true)
        return
      }
      cmp.disabledMoneda.set(false)
    })

    effect(() => {
      if (cmp.clean()) {
        cmp.haveRelacion.set(false)
        cmp.dataUpdate = null
        cmp.detalle.set([])
        cmp.cleanDataCalcular()
        cmp.detalleAnticipos = []
        cmp.aCuenta.set(0)
      }
    })

    effect(() => {
      if (cmp.clean()) return 
      const clienteStatus = cmp.disabledCliente()
      if (clienteStatus && cmp.firstDetalle()) {
        cmp.firstDetalle.set(false)
        return
      }
      if (clienteStatus && cmp.detalleSize() == -1) {
        const mock = [...mockItems]
        const format = mock.map(item => ({ ...item, codalm: this.sesion.getAlmacenDefecto(), tipinv: obtenerInventarioDefault(cmp.inventarioList)}))
        cmp.detalle.set(format)
        return
      }
    })

    effect(() => {
      if (cmp.generaAnticipo() && !cmp.anticipoGenerado) {
        cmp.generarItemAnticipo()
        cmp.anticipoGenerado = true
      }
      if (!cmp.generaAnticipo()) {
        cmp.anticipoGenerado = false
      }
    })

    effect(() => {
      const codmon = this.motivoStoreService.codmon()
      cmp.getDetalle(codmon)
    })
    effect(() => {
      if (cmp.back()) {
        cmp.return()
      }
    })
  }
}
