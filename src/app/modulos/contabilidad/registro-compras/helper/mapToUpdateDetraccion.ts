import { IDetraccion, UpdateDetraccionData } from "../models/detraccion.store.interface";

export function mapToUpdateDetraccion (tipo:number, docume:number, data:IDetraccion): UpdateDetraccionData{
    return {
        ddetrac: data.ddetrac,
        fdetrac: data.fdetrac,
        tipo,
        docume
    }
}