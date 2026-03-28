import { Injectable, signal } from "@angular/core";
import { IDocumentoOrigen } from "../../../models/documento-origen.store.interface";

@Injectable()
export class DocumentoOrigenStore {

    data = signal<IDocumentoOrigen>({})

    initData(fecha:string, tipcam:number | string) {
        this.data.update(current => ({...current, femisi: fecha, tipcam: Number(tipcam) }))
    }

    setTipcam(tipcam:number | string) {
        this.data.update(current => ({ ...current, tipcam: Number(tipcam) }))
    }

    loadData(data:IDocumentoOrigen) {
        this.data.set(data)
    }
}