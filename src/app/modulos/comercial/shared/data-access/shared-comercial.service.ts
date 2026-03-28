import { HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { urlErp, urlProduccion, urlReport } from '@shared/utils/general/url';
import { ApiService } from '@shared/data-access/api.service';
import { ApiReportService } from '@shared/data-access/api-report.service';
import { SeguimientoFiltro } from '../models/seguimiento-filtro.model';
import { FiltroMaterialesEstandar, MaterialEstandar } from '../models/material-estandar.model';

@Injectable({
    providedIn: 'root'
})

export class SharedComercialService {

    private api = inject(ApiService)
    private apiReport = inject(ApiReportService)

    getSunat() {
        return this.api.get<any>(`${urlErp}/estado/envioSunat/buscar`)
            .pipe(map(res => res.list ?? []))
    }

    downloadExcelSeguimientoDocumento(sender: SeguimientoFiltro): Observable<Blob> {
        const params = new HttpParams()
            .set('fdesde', sender.fdesde)
            .set('fhasta', sender.fhasta)
            .set('tipdoc', sender.tipdoc)
            .set('codsuc', sender.codsuc)
            .set('codven', sender.codven)
            .set('codmot', sender.codmot)
            .set('situac', sender.situac)
            .set('codcli', sender.codcli)
            .set('tipoestructura', sender.tipoestructura)
        return this.apiReport.get(`${urlReport}/seguimiento-documento/excel`, params)
    }

    findMaterialesEstandar(filtroMateriales: FiltroMaterialesEstandar){
            const params = new HttpParams()
            .set('tipinvpro', filtroMateriales.tipinvpro ?? '')
            .set('codartpro', filtroMateriales.codartpro ?? '')
            .set('codclase', filtroMateriales.codclase ?? '')
            .set('codadd01pro', filtroMateriales.codadd01pro ?? '')
            .set('codadd02pro', filtroMateriales.codadd02pro ?? '')
            .set('item', filtroMateriales.item ?? '')
            .set('tipinvstd', filtroMateriales.tipinvstd ?? '')
            .set('codartstd', filtroMateriales.codartstd ?? '')
            .set('etapa', filtroMateriales.etapa ?? '')
            .set('swacti', filtroMateriales.swacti ?? 'S')
            .set('cantidori', filtroMateriales.cantidori ?? '')
            .set('piezasori', filtroMateriales.piezasori ?? '')
            .set('largoori', filtroMateriales.largoori ?? '')
            .set('clases', filtroMateriales.clases ?? '');
            return this.api.get<MaterialEstandar[]>(`${urlProduccion}/materiales-estandar/v2/buscar`, params).pipe(  
            );
    }
}
