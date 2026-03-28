import { effect, inject, Injectable } from '@angular/core';
import { MotivoComercialStoreService } from '@comercial/shared/ui/cabecera-documento-comercial/store/motivo-comercial-store.service';
import { keyComercial } from '@comercial/shared/utils/constantes';
import { mockItems } from '@shared/modulos/comercial-logistica/utils/mock-data';
import { SesionService } from 'core-tsi';
import { MotivoLogisticaStoreService } from 'modulos/logistica/shared/ui/cabecera-documento-logistica/store/motivo-logistica-store.service';
import { keyLogistica } from 'modulos/logistica/shared/utils/constantes';
import { obtenerInventarioDefault } from 'shared-tsi';
import { docsWithoutDocumentoRelacion } from '../models/config-register';

@Injectable({
  providedIn: 'root'
})

export class GeneralEffectsService {

  private readonly motivoComercialStoreService = inject(MotivoComercialStoreService)
  private readonly motivoLogisticaStoreService = inject(MotivoLogisticaStoreService)
  private readonly sesion = inject(SesionService)

  innitEffects(cmp: any, validaMoneda: boolean = true) {
    if (validaMoneda) {
      effect(() => {
        const size = cmp.detalleSize()
        if (size > 0) {
          cmp.disabledMoneda.set(true)
          return
        }
        cmp.disabledMoneda.set(false)
      })
    }

    effect(() => {
      if (Object.values(keyComercial).includes(cmp.keyDocumento)) {
        cmp.getDetalle(this.motivoComercialStoreService.codmon())
      }
    })

    effect(() => {
      if (Object.values(keyLogistica).includes(cmp.keyDocumento)) {
        cmp.getDetalle(this.motivoLogisticaStoreService.codmon())
      }
    })

    effect(() => {
      if (cmp.clean()) return
      const clienteStatus = cmp.disabledCliente()
      if (clienteStatus && cmp.detalleSize() == -1) {
        const mock = [...mockItems]
        const format = mock.map(item => ({ ...item, codalm: this.sesion.getAlmacenDefecto(), tipinv: obtenerInventarioDefault(this.sesion.getInventarios()) }))
        cmp.detalle.set(format)
        return
      }
    })

    effect(() => {
      if (cmp.back()) {
        cmp.return()
      }
    })

    effect(() => {
      if (cmp.clean()) {
        cmp.dataUpdate = null
        cmp.detalle.set([])
        cmp.dataCalculo.set([])
        if (cmp.resetCalculos) cmp.resetCalculos()
        if (!docsWithoutDocumentoRelacion.includes(cmp.keyDocumento)) cmp.documentoRelacion.set([])
      }
    })
  }
}