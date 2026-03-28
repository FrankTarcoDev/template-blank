export class GananciaPerdidaFuncion {

    id_cia?: number;
    codigo?: number;
    tipo?: string;
    titulo?: string;
    signo?: string;
    detalle?: DetalleGananciaPerdidaFuncion[];

}

export class DetalleGananciaPerdidaFuncion {
    codigo?:number;
    cuenta?:string;
    cuentaDesc?:string;
}