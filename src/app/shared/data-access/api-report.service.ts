import { HttpClient, HttpContext, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { TOAST_LOADING } from '../../interceptor/peticion-api.interceptor';
import { API_DESC } from 'interceptor/peticion-history.interceptor';

@Injectable({
  providedIn: 'root'
})

export class ApiReportService {

  private http = inject(HttpClient)

  get(url: string, params?: HttpParams, descri:string = 'DESCONOCIDO') {
    const context = new HttpContext()
      .set(TOAST_LOADING, true)
      .set(API_DESC, descri)
    if (params) {
      return this.http.get(url, { params, context, responseType: 'blob' })
    }
    return this.http.get(url, { context, responseType: 'blob' })
  }

  post<T>(url: string, body?: T, params?: HttpParams, descri:string = 'DESCONOCIDO') {
    const context = new HttpContext()
      .set(TOAST_LOADING, true)
      .set(API_DESC, descri)
    if (params) {
      return this.http.post(url, body, { params, context, responseType: 'blob' })
    }
    return this.http.post(url, body, { context, responseType: 'blob' })
  }

  put<T>(url: string, body?: T, params?: HttpParams, descri:string = 'DESCONOCIDO') {
    const context = new HttpContext()
      .set(TOAST_LOADING, true)
      .set(API_DESC, descri)
    if (params) {
      return this.http.post(url, body, { params, context, responseType: 'blob' })
    }
    return this.http.post(url, body, { context, responseType: 'blob' })
  }

  getNoBlob<T>(url: string, params?: HttpParams, descri:string = 'DESCONOCIDO') {
    const context = new HttpContext()
      .set(TOAST_LOADING, true)
      .set(API_DESC, descri)
    if (params) {
      return this.http.get<T>(url, { params, context })
    }
    return this.http.get<T>(url, { context })
  }

  postNoBlob<T>(url: string, body?: any, params?: HttpParams, descri:string = 'DESCONOCIDO') {
    const context = new HttpContext()
      .set(TOAST_LOADING, true)
      .set(API_DESC, descri)
    if (params) {
      return this.http.post<T>(url, body, { params, context })
    }
    return this.http.post<T>(url, body, { context })
  }
}
