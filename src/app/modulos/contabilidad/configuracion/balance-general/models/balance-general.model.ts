import { DetalleGananciaPerdidaFuncion } from "@contabilidad/configuracion/ganancia-perdida-funcion/models/ganancia-perdida-funcion.model";

export class BalanceGeneral {
    id_cia?: number;
    codigo?: number;
    tipo?: string;
    titulo?: string;
    codadic?: number;
    consig?: string
    detalle?: DetalleGananciaPerdidaFuncion[];
}