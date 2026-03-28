export class UpdateMovimientos {

    libro?:         string;
    periodo?:       number;
    mes?:           number;
    asiento?:       number;
    item?:          number;
    sitem?:         number;
    swchkconcilia?: string;

}

export class Movimientos extends UpdateMovimientos {
    cuenta?: string;
    codigo?: string;
    razon?: string;
    fecha?: string;
    numero?: string;
    moneda01?: string;
    debe?: number;
    haber?: number;
    saldo?: number;
    pendebe?: number;
    penhaber?: number;
    tipcam?: number;
    concep?: string;
    topera?: string;
    destopera?: string;
    periodocob?: number;
    mescob?: number;
    referencia?: string;
    numeroref?: string;
    coduser?: string;
    usuario?: string;
    selected?: boolean;
    numite?:number;
}

