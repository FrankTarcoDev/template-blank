import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { urlReport } from '../../../../../shared/utils/general/url';
import { ApiReportService } from '../../../../../shared/data-access/api-report.service';

@Injectable({
    providedIn: 'root'
})

export class ComunicacionBajaResumenDiarioReportService {

    private apiReport = inject(ApiReportService)

    printDetalleResumenDiarioPDF(idres: number): Observable<any> {
        return this.apiReport.get(`${urlReport}/fe-resumen-diario-cab/${idres}/detalle/pdf`)
    }
}
