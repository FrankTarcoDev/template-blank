import { Injectable, signal } from "@angular/core";
import { ClienteDetraccionData, IDetraccion } from "@contabilidad/registro-compras/models/detraccion.store.interface";

@Injectable()
export class DetraccionStore {

    data = signal<IDetraccion>({})
    readonly _data = this.data.asReadonly()

    initLoad(c:ClienteDetraccionData, periodo:number, mes:number) {
        const { tident, dident, razonc, codpro } = c
        this.data.update(current => ({...current,
            codpro,
            provadq:true,
            tident,
            dident,
            razonc,
            periodo: `${periodo}${mes?.toString().padStart(2,'0')}`
        }))

    }

    setData(c:IDetraccion) {
        this.data.set(c)
    }

    setDataDocumento(imp:number, moneda:string, tipcam:number, tdocum:string) {
        this.data.update(current => ({ ...current, importe: imp, moneda, tipcam, tipcomp: tdocum }))
    }

}