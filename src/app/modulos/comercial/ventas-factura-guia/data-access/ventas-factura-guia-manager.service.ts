import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { urlErp } from '../../../../shared/utils/general/url';
import { ApiService } from '../../../../shared/data-access/api.service';
import { DocumentoPadre } from '@shared/modals/comercial-logistica/features/md-documento-padre/models/documento-padre.model';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { EMPTY, map } from 'rxjs';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';
import { TProyectosService } from '@contabilidad/configuracion/proyectos/data-access/tproyectos.service';

const urlFactura = `${urlErp}/factura`
const urlBoleta = `${urlErp}/boleta`
const urlNotaCredito = `${urlErp}/nota-credito`

@Injectable({
  providedIn: 'root'
})

export class VentasFacturaGuiaManagerService {

  private api = inject(ApiService)
  private tProyectosService = inject(TProyectosService);

  anular(tipdoc: number, numint: number, comentario: string) {
    const rutas: { [key: number]: string } = {
      1: "factura",
      3: "boleta",
      7: "nota-credito",
      8: "nota-debito"
    }
    const ruta = rutas[tipdoc]
    const params = new HttpParams().set('comentario', comentario)
    return this.api.put(`${urlErp}/${ruta}/${numint}/v2/anular`, null, params)
  }

  findFacturas(codcli: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number) {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('moneda', moneda ?? '')
      .set('codsuc', codsuc ?? '')
      .set('femisi', femisi ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
    return this.api.get<DocumentoPadre[]>(`${urlFactura}/buscar/facturas-para-devolucion`, params)
  }

  heredarFacturas(numint: number, numints: string) {
    const params = new HttpParams()
      .set('numints', numints ?? '')
      .set('esDevolucion', true)
    return this.api.get<DocumentosCab>(`${urlFactura}/${numint}/heredar`, params).pipe(
      map(doc => {
        if (doc?.detallePendiente) {
          doc.detallePendiente = doc.detallePendiente.map(det => ({
            ...det,
            total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4)
          }))
        }
        return doc
      })
    )
  }

  findBoletas(codcli: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number) {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('moneda', moneda ?? '')
      .set('codsuc', codsuc ?? '')
      .set('femisi', femisi ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
    return this.api.get<DocumentoPadre[]>(`${urlBoleta}/buscar/boletas-para-devolucion`, params)
  }

  heredarBoletas(numint: number, numints: string) {
    const params = new HttpParams()
      .set('numints', numints ?? '')
      .set('esDevolucion', true)
    return this.api.get<DocumentosCab>(`${urlBoleta}/${numint}/heredar`, params).pipe(
      map(doc => {
        if (doc?.detallePendiente) {
          doc.detallePendiente = doc.detallePendiente.map(det => ({
            ...det,
            total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4)
          }))
        }
        return doc
      })
    )
  }

  findNotasCredito(codcli: string, moneda: string, codsuc: number, femisi: string, periodo: number, mes: number, codmot?: number) {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('moneda', moneda ?? '')
      .set('codsuc', codsuc ?? '')
      .set('femisi', femisi ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('codmot', codmot ?? -1)
    return this.api.get<DocumentoPadre[]>(`${urlNotaCredito}/buscar/notas-credito-para-guias`, params)
  }

  heredarNotasCredito(numint: number, numints: string) {
    const params = new HttpParams()
      .set('numints', numints ?? '')
      .set('esDevolucion', false)
    return this.api.get<DocumentosCab>(`${urlNotaCredito}/${numint}/heredar`, params).pipe(
      map(doc => {
        if (doc?.detallePendiente) {
          doc.detallePendiente = doc.detallePendiente.map(det => ({
            ...det,
            total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4)
          }))
        }
        return doc
      })
    )
  }

  loadProyectos(tipdoc: number) {
    if (tipdoc != 1) {
      return EMPTY
    }
    return this.tProyectosService.findAll()
  }

  findComprobanteOrigen(codcli: string, moneda: string, codsuc: number, periodo: number, mes: number, tipdoc: number) {
    const params = new HttpParams()
      .set('codcli', codcli ?? '')
      .set('moneda', moneda ?? '')
      .set('codsuc', codsuc ?? '')
      .set('periodo', periodo ?? '')
      .set('mes', mes ?? '')
      .set('tipdoc', tipdoc ?? '')

    return this.api.get<any>(`${urlErp}/documentoCab/buscar-docs-cred_or_debit`, params).pipe(
      map(docs => {
        if (!docs.list || docs.list.length === 0) {
          throw new Error('No se encontraron documentos de origen.')
        }
        return docs.list
      })
    )
  }

  obtenerFactura(numint: number) {
    return this.api.get<any>(`${urlErp}/factura/${numint}`).pipe(
      map(doc => doc.object || null))
  }

  obtenerBoleta(numint: number) {
    return this.api.get<any>(`${urlErp}/boleta/${numint}`).pipe(
      map(doc => doc.object || null))
  }

  heredarComprobanteOrigen(tipdoc: number, numint: number) {
    const tipos: { [key: number]: () => any } = {
      1: () => this.obtenerFactura(numint),
      3: () => this.obtenerBoleta(numint)
    }
    const fn = tipos[tipdoc];
    return fn ? fn().pipe(
      map((doc: any) => {
        if (doc?.detalle) {
          doc.detallePendiente = doc.detalle.map((det: any) => ({
            ...det,
            total: calcularTotal(det.cantid, det.preuni, det.pordes1, det.pordes2, det.pordes3, det.pordes4)
          }))
          return doc
        }
      })
    ) : EMPTY
  }
}