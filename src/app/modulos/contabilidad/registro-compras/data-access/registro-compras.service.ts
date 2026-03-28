import { inject, Injectable } from '@angular/core';
import { urlErp } from '@shared/utils/general/url';
import { HttpParams } from '@angular/common/http';
import { ConsultaContabilidad } from '@contabilidad-shared/models/consulta-contabilidad';
import { catchError, concatMap, from, map, Observable, of, switchMap } from 'rxjs';
import { RegistroComprasResponse, RegistroComprasRetencion } from '@registro-compras/models/registro-compras-response';
import { ApiService } from '@shared/data-access/api.service';
import { DocumentoRegistroCompras, RegistroComprasRequest } from '../models/registro-compras-request';
import { DetalleMantenerAsiento } from '@contabilidad/mantener-asiento/models/mantener-asiento-request';
import { mapAsientoResponse } from '../helper/mapResponseToAsientoContable';
import { mapVincularGuiaToRegistroCompras } from '../helper/mapVincularGuiaToRegistroCompras';
import { RegistroComprasGuiaService } from './registro-compras-guia.service';
import { sumarValores } from 'shared-tsi';
import { toPercent } from '@contabilidad/shared/utils/funciones';
import { ValidarSireRequest } from '../models/validar-sire.request';
import { DocumentosAdjuntosService } from '@shared/data-access/documentos-adjuntos.service';
import { mapBase64ToFile } from '@shared/utils/general/valida-adjunto';
import { mapToRequestAdjuntoCompras } from '@shared/modals/general/helper/mapToRequestAdjuntoCompras';

const baseUrl = `${urlErp}/compr010`
const baseRegCompras = `${urlErp}/registro-compras`
@Injectable({
  providedIn: 'root'
})
export class RegistroComprasService {

  private api = inject(ApiService)
  private service_compr010_guia = inject(RegistroComprasGuiaService)
  private service_adjunto = inject(DocumentosAdjuntosService)

  findAllResources() {
    return this.api.get<any>(`${urlErp}/general/registro-compras/recursos-completos`).pipe(
      map(response => ({ ...response, tDocumes: [... new Map((response.tDocumes ?? []).map(item => [item.codigo, item])).values()] }))
    );
  }

  findAll(sender: ConsultaContabilidad, sire: boolean = false): Observable<RegistroComprasResponse[]> {
    const params = new HttpParams()
      .set('libro', sender.libro ?? '')
      .set('periodo', sender.periodo ?? '')
      .set('mes', sender.mes ?? '')
      .set('situac', sender.situac ?? '')
      .set('codpro', sender.codcli ?? '')
      .set('swcaja', sender.swcaja ? 'S' : 'N')
      .set('asiento', sender.asiento ?? '')
      .set('soloCancelados', sender.swCancelados ?? 'S')
      .set('limit', sender.limit ?? 100)
      .set('offset', sender.offset ?? 0)
      .set('swsire', sender.swsire ?? '')

    return this.api.get<RegistroComprasResponse[]>(`${baseUrl}/buscar`, params).pipe(
      map((response: any) => response.map(item => this.generateCamposConcatenados(item)))
    )
  }

  findAllRetenciones(codpro: string, fecha: string) {
    const params = new HttpParams()
      .set('codpro', codpro ?? '')
      .set('fecha', fecha ?? '')
    return this.api.get<RegistroComprasRetencion[]>(`${baseUrl}/retenciones/buscar`, params)
  }

  findByNumint(tipo: number, docume: number) {
    return this.api.get<DocumentoRegistroCompras>(`${baseRegCompras}/obtener/${tipo}/${docume}`).pipe(
      map(cmp => ({
        ...cmp,
        disabledProveedor: !!cmp.codpro,
        disabledCuenta: !!cmp.cuenta,
        disabledCtaGasto: !!cmp.ctagasto,
        disabledCcosto: !!cmp.ccosto,
        disabledSubcco: !!cmp.subccosto,
        disabledProyecto: !!cmp.proyec,
        disabledVeh: !!cmp.codveh,
        disabledCtaAlt: !!cmp.ctaalternativa,
        tipcam01: cmp.tipcam01 ?? cmp.tcamb01,
        tipcam02: cmp.tipcam02 ?? cmp.tcamb02,
        detalle: cmp.detalle?.map(det => ({...det, importe: det.preuni * det.cantid, factor: toPercent(det.cantid / sumarValores(cmp.detalle, 'cantid'), 2) }))
      }))
    );
  }

  findByGuiaInterna(numint: number) {
    const params = new HttpParams().set('numint', numint ?? '')
    return this.api.get<DocumentoRegistroCompras>(`${baseUrl}/obtener-importar`, params).pipe(
      map(cmp => ({
        ...cmp,
        disabledProveedor: !!cmp.codpro,
        disabledCuenta: !!cmp.cuenta,
        disabledCtaGasto: !!cmp.ctagasto,
        disabledCcosto: !!cmp.ccosto,
        disabledSubcco: !!cmp.subccosto,
        disabledProyecto: !!cmp.proyec,
        disabledVeh: !!cmp.codveh,
        disabledCtaAlt: !!cmp.ctaalternativa,
        tipcam01: cmp.tipcam01 ?? cmp.tcamb01,
        tipcam02: cmp.tipcam02 ?? cmp.tcamb02
      }))
    );
  }

  findWithAsiento(tipo: number, docume: number) {
    return this.api.get<RegistroComprasRequest>(`${baseRegCompras}/con-asiento-completo/${tipo}/${docume}`).pipe(
      map(mapAsientoResponse)
    );
  }

  findUniqueRegistro(codpro: string, tipdoc: string, serie: string, numero: string, tipo?:number, docume?:number): Observable<any> {
    const params = new HttpParams()
      .set('codpro', codpro ?? '')
      .set('tipdoc', tipdoc ?? '')
      .set('serie', serie ?? '')
      .set('numero', numero ?? '')
      .set('tipo', tipo ?? '')
      .set('docume', docume ?? '')

    return this.api.get(`${baseRegCompras}/verificar-mixto`, params)
  }

  findExistsSire(sender: ValidarSireRequest) {
    return this.api.post(`${baseRegCompras}/validar-comprobante`, sender)
  }

  generateDetail(tipo: number, docume: number) {
    return this.api.get<DetalleMantenerAsiento[]>(`${baseRegCompras}/cuentas-predeterminadas/v2/${tipo}/${docume}`).pipe(
      map(detail => detail.map((det, i) => ({
        ...det,
        tcambio: det.tcambio01 / det.tcambio02,
        disabledCuenta: !!det.cuenta,
        disabledCCosto: !!det.ccosto,
        disabledProyec: !!det.proyec,
        disabledSubcco: !!det.subcco,
        allDisabledCliente: true,
        disabledFecha: true,
        disabledNumero: true,
        disabledSerie: true,
        disabledTdocum: true,
        item: i + 1
      })))
    );
  }

  save(sender: RegistroComprasRequest, numintgui?: number, file?:File) {
    return this.api.post(`${baseRegCompras}`, sender).pipe(
      concatMap((response: DocumentoRegistroCompras) => {
        if (!file) return of(response)
        return from(mapBase64ToFile(file)).pipe(
          concatMap(fileBase64 => this.service_adjunto.saveCompr010(mapToRequestAdjuntoCompras(fileBase64, response.tipo, response.docume))),
          catchError(() => of(response)),
          map(() => response)
        );
      }),
      concatMap((response: DocumentoRegistroCompras) => {
        if (!numintgui) return of(response)
        return this.service_compr010_guia.asignarGuia(mapVincularGuiaToRegistroCompras(response?.tipo, response?.docume, numintgui ?? 0)).pipe(
          catchError(() => of(response)),
          map(() => response)
        )
      })
    );
  }

  update(sender: RegistroComprasRequest) {
    return this.api.put(`${baseRegCompras}`, sender);
  }



  private generateCamposConcatenados(item: RegistroComprasResponse) {
    return ({
      ...item,
      numint: `${item.tipo ?? ''}-${item.docume ?? ''}`,
      serienumero: `${item.nserie ?? ''}-${item.numero ?? ''}`,
      tipodocu: `${item.tipcaja ?? ''}-${item.doccaja ?? ''}`,
      serienumerocom: `${item.opseries ?? ''}-${item.opnumdoc ?? ''}`
    })
  }

}
