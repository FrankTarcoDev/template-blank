import { effect, Injectable } from '@angular/core';
import { CabeceraDocumentoLogisticaComponent } from '../cabecera-documento-logistica.component';

@Injectable({
  providedIn: 'root'
})

export class CabeceraDocumentoLogisticaEffectsService {

  initEffects(cmp: CabeceraDocumentoLogisticaComponent) {
    effect(() => {
      const data = cmp.dataDocumento()
      if (cmp.isInit && data && cmp.recursosReady() && !cmp.isReutilizar() && !cmp.isPadre()) {
        cmp.newDocument()
        cmp.clean.set(false)
        if (cmp.isTomaInventario()) {
          cmp.loadDataByDoc(data)
        } else {
          cmp.loadDataGeneral(data)
        }
        cmp.isInit = false
      }
    })

    effect(() => {
      if (cmp.isReutilizar() && cmp.dataDocumento()) {
        cmp.loadDataGeneral(cmp.dataDocumento())
      }
    })

    effect(() => {
      if (cmp.isPadre() && cmp.dataDocumento()) {
        cmp.loadDataGeneral(cmp.dataDocumento(), false, true)
      }
    })

    effect(() => {
      cmp.buildClasesDefecto()
    })

    effect(() => {
      if (cmp.docsWithAlmacenDefecto()) {
        if (cmp.almacenesComputedDefecto().length > 0) {
          cmp.almacenesDefectoChange.emit(cmp.almacenesComputedDefecto())
          cmp.dataSender.update(data => ({ ...data, almacenDefecto: cmp.almacenesComputedDefecto()[0].codalm }))
          if (cmp.docsWithEmitAlmacenDefecto()) cmp.emitAlmDef.emit({ almacenDefecto: cmp.almacenesComputedDefecto()[0].codalm })
        } else {
          cmp.dataSender.update(data => ({ ...data, almacenDefecto: null }))
          if (cmp.docsWithEmitAlmacenDefecto()) cmp.emitAlmDef.emit({ almacenDefecto: null })
        }
      }
    })

    effect(() => {
      if (cmp.docsWithAlmacenDestino()) {
        if (cmp.almacenesComputedDestino().length > 0) {
          cmp.almacenesDestinoChange.emit(cmp.almacenesComputedDestino())
          cmp.dataSender.update(data => ({ ...data, almacenDestino: cmp.almacenesComputedDestino()[0].codalm }))
        } else {
          cmp.dataSender.update(data => ({ ...data, almacenDestino: null }))
        }
      }
    })

    effect(() => {
      if (cmp.clean()) {
        cmp.newDocument(true)
        cmp.clean.set(false)
        cmp.withFiltro.set(true)
      }
    })
  }
}