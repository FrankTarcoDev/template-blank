import { IReferenciaContable } from "@contabilidad/shared/models/referencia-contable.store.interface";

export class MantenerAsientoRequest {
    cabecera?: CabeceraMantenerAsiento;
    detalle?:DetalleMantenerAsiento[]
}

export class CabeceraMantenerAsiento {
    asiento?: number;
    codban?: string;
    codigo?: string;
    concep?: string;
    factua?: string;
    fcreac?: string;
    femisi?: string;
    fecha?: string;
    libro?: string;
    mes?: number;
    dia?: number;
    moneda?: string;
    codmon?:string;
    motivo?: string | number;
    ncontab?: string;
    nombre?: string;
    numret?: string;
    periodo?: number;
    referencia?: string;
    girara?: string;
    serret?: string;
    situac?: number;
    tasien?: any;
    tipcam?: number | string;
    tcamb01?: number;
    tcamb02?: number;
    usrlck?: string;
    usuari?: string;
    coduni?: number;
    codflu?: number;
    desflu?:string;
    desuni?:string;
    disabledFlujo?:boolean;
    disabledUnidad?:boolean;

}

export class DetalleMantenerAsiento extends IReferenciaContable{
    concep?: string;
    asiento?: number;
    ccosto?: string;
    desccosto?: string;
    codigo?: string;
    disabledCodcli?:boolean;
    codporret?: string;
    ctaalternativa?: string;
    desctaalternativa?:string;
    disabledctaalternativa?:boolean;
    cuenta?: string;
    descuenta?:string;
    disabledCuenta?:boolean;
    debe01?: number;
    debe02?: number;
    dh?: string;
    dident?: string;
    docume?: string;
    factua?: string;
    fcreac?: string;
    fdocum?: string;
    fecha?: string;
    haber?: number;
    haber01?: number;
    haber02?: number;
    impor01?: number | string;
    impor02?: number | string;
    importe?: number | string;
    item?: number;
    libro?: string;
    mes?: number;
    moneda?: string;
    numero?: string;
    periodo?: number;
    proyec?: string;
    desproyec?:string;
    razon?: string;
    regcomcol?: string;
    saldo?: number;
    serie?: string;
    sitem?: string;
    subcco?: string;
    dessubcco?:string;
    swchkconcilia?: boolean;
    swgasoper?: number;
    swprovicion?: boolean;
    tasien?: any;
    tcambio01?: number;
    tcambio02?: number;
    tcambio?: number | string;
    tdocum?: string;
    tident?: string;
    tipo?: string;
    topera?: string;
    usuari?: string;
    // codclir?: string;
    // codenv?: string;
    // codveh?: string;
    // codtra?: string;

    id?:string;

    disabledCCosto?:boolean;
    disabledSubcco?:boolean;
    disabledProyec?:boolean

    allDisabledCliente?:boolean
    disabledTdocum?:boolean;
    disabledSerie?:boolean;
    disabledNumero?:boolean;
    disabledFecha?:boolean;

    // REFERNCIA CONTABLE
    idListTsi?:string;

}