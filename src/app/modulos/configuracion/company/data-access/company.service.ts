import { inject, Injectable } from '@angular/core';
import { ApiService } from '@shared/data-access/api.service';
import { urlErp } from '@shared/utils/general/url';
import { CompanyFactor } from '../models/company-factor';
import { SesionService } from 'core-tsi';
import { HttpParams } from '@angular/common/http';
import { API_MESSAGE } from './api-message';

const baseUrl = `${urlErp}/company`

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

  private api = inject(ApiService)
  private sesion = inject(SesionService)

  private get cia() {
    return this.sesion.getIdCia()
  }

  findAllFactors() {
    const params = new HttpParams()
      .set('cia', this.cia ?? '')
    return this.api.get<CompanyFactor[]>(`${baseUrl}/factor/buscar`, params, API_MESSAGE.FIND_ALL_FACTORS_COMPANY)
  }

}
