export class RetencionStore {
    asiento?:number;
    numint?:number;
    libro?:string;
    periodo?:number;
    mes?:number;
    serie?:string;
    numero?:number;
    femisi?:string;
    tcambio?:number | string;
    moneda?:string;
    codpro?:string;
    razonc?:string;
    cuentaret?:string;
    descuentaret?:string;
    cuentaigv?:string;
    descuentaigv?:string;

    disabledProveedor?:boolean = false;
    disabledCuentaRet?:boolean = false;
    disabledCuentaIgv?:boolean = false;

}