import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '@shared/data-access/api.service';
import { urlReport } from '@shared/utils/general/url';
import { FormDataModel } from '@comercial/shared/models/form-data.model';

@Injectable({
    providedIn: 'root'
})

export class ListaPreciosClientesProveedoresManagerService {

    private api = inject(ApiService)

    importListaPrecio(sender: FormDataModel): Observable<Blob> {
        let formData: FormData = new FormData()
        formData.append('file', sender.file)
        formData.append('ruc', sender.ruc)
        formData.append('razonc', sender.razonc)
        formData.append('nombrearchivo', sender.nombrearchivo)
        return this.api.put(`${urlReport}/lista-precios/importa-lprecios`, formData)
    }
}