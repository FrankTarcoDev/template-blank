import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { calcularTotal } from '@shared/modulos/comercial-logistica/utils/funciones';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { map } from 'rxjs';
import { MdReutilizarDocumentosComponent } from '../md-reutilizar-documentos.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { configModal, handleModal } from 'ng-components-tsi';
import { keyComercial } from '@comercial/shared/utils/constantes';
import { DocumentosCab } from '@shared/modulos/comercial-logistica/models/documento-cab.model';
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { keyDocumento, mapTipoDocumento } from '@shared/modulos/comercial-logistica/utils/constantes';

const baseUlr = `${urlErp}/documento-generico`

@Injectable({
  providedIn: 'root'
})

export class ReutilizarDocumentoService {

  private api = inject(ApiService)
  private modalService = inject(NgbModal)

  openReutilizar(sender: HeaderDataSender, handleReutilizar: (result: DocumentosCab) => void, tipdoc: keyDocumento = keyComercial.COTIZACION, isRecotizar: boolean = false, incMateriales: boolean = false) {
    const { femisi, tipcam, codmon } = sender
    const _modalRef = this.modalService.open(MdReutilizarDocumentosComponent, configModal('md'))
    _modalRef.componentInstance.tipdoc = mapTipoDocumento[tipdoc]
    _modalRef.componentInstance.isRecotizar = isRecotizar
    _modalRef.componentInstance.incMateriales = incMateriales
    _modalRef.componentInstance.femisiref = femisi
    _modalRef.componentInstance.tipcamref = tipcam
    _modalRef.componentInstance.monedaref = codmon
    handleModal(_modalRef, (result: DocumentosCab) => handleReutilizar(result))
  }

  getData(tipdoc: keyDocumento, serie: string, numero: string, all?: boolean) {
    const params = new HttpParams()
      .set('all', all ?? false)
    return this.api.get<any>(`${baseUlr}/${tipdoc}/${serie}/${numero}`, params)
  }

  getTotalData(tipdoc: keyDocumento, serie: string, numero: string, moneda: string, tipcam: string, femisi: string, incMateriales?: boolean) {
    const params = new HttpParams()
      .set('tipdoc', tipdoc ?? '')
      .set('serie', serie ?? '')
      .set('numero', numero ?? '')
      .set('moneda', moneda ?? '')
      .set('tipcam', tipcam ?? '')
      .set('femisi', femisi ?? '')
      .set('incMateriales', incMateriales ?? false)
    return this.api.get<DocumentosCab>(`${baseUlr}/reutilizar-documento`, params).pipe(
      map((res: any) => ({
        ...res,
        razonsocial: res.razonc,
        moneda: res.tipmon,
        dident: res.ruc,
        incigv: res.incigv == 'S' ? true : false,
        direccion: res.direc ?? res.direc1,
        contactoEmail: res.contacto?.email,
        contacto: res.contacto?.atenci,
        codcont: res.contacto?.codcont,
        detalle: res.detalle?.map(det => ({
          ...det,
          total: calcularTotal(
            det.cantid,
            det.preuni,
            det.pordes1,
            det.pordes2,
            det.pordes3,
            det.pordes4
          ),
          materiales: det.materiales?.map(mat => ({
            ...mat,
            fstock: mat.fstockref
          }))
        }))
      }))
    )
  }
}
